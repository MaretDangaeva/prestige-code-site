/* Deploy privately from the school account. Secrets belong in Script Properties. */
var HEADER_ROW = 5;
var START_COLUMN = 2;
var HEADERS = ['Дата заявки','Имя родителя','Электронная почта','Способ связи','Контакт','Курс','Формат','Статус заявки','Telegram','Страница','ID заявки','Попытки Telegram','Следующая попытка','ID сообщения','Ошибка доставки','Дата согласия','Ключ подтверждения'];
var METHODS = {call:'Звонок',max:'MAX',whatsapp:'WhatsApp',telegram:'Telegram'};
var FORMATS = {help:'Помогите выбрать',individual:'Индивидуально',group:'В группе'};
var COURSES = ['Помогите выбрать','Unity','Minecraft','ИИ в программировании','Разработка игр с ИИ','Roblox Studio','Scratch'];
var WEBSITE = 'https://prestige-code.ru';
var SPREADSHEET_ID = '11GS8W58_9e7jgoXTRkM2glg8rroITDySr4kNomgRpAY';
var MAX_ATTEMPTS = 12;
var ATTRIBUTION = ['source','utm_source','utm_medium','utm_campaign','utm_content','utm_term','landing_page','referrer_host'];
HEADERS = HEADERS.concat(['Источник','UTM source','UTM medium','Кампания','Объявление / ссылка','Ключевое слово','Первая страница','Сайт перехода']);

function properties_() { return PropertiesService.getScriptProperties(); }
function sheet_() {
  var id = properties_().getProperty('SPREADSHEET_ID') || SPREADSHEET_ID;
  if (!id) throw new Error('NOT_CONFIGURED');
  var sheet = SpreadsheetApp.openById(id).getSheetByName('Заявки');
  if (!sheet) throw new Error('SHEET_MISSING');
  return sheet;
}
function hash_(value) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(value),Utilities.Charset.UTF_8)
    .map(function(byte) { return ('0'+((byte+256)%256).toString(16)).slice(-2); }).join('');
}
function literal_(value) { var text=String(value); return /^[=+\-@\t\r]/.test(text) ? "'"+text : text; }
function text_(value) { return String(value == null ? '' : value).replace(/^'(?=[=+\-@])/,''); }
function json_(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
function findRow_(sheet,id) {
  var count=sheet.getLastRow()-HEADER_ROW;
  if (count<=0) return 0;
  var match=sheet.getRange(HEADER_ROW+1,12,count,1).createTextFinder(id).matchEntireCell(true).findNext();
  return match ? match.getRow() : 0;
}
function validate_(input) {
  var data={};
  ['name','email','contact','method','course','format','page','requestId','receipt'].forEach(function(key) {
    if (typeof input[key] !== 'string') throw new Error('INVALID');
    data[key]=input[key].trim();
  });
  if (input.website || input.consent !== 'yes') throw new Error('INVALID');
  if (!/^[a-f0-9]{32}$/.test(data.requestId) || !/^[a-f0-9]{32}$/.test(data.receipt)) throw new Error('INVALID');
  if (!data.name || data.name.length>60 || /[\r\n\x00]/.test(data.name)) throw new Error('INVALID');
  if (data.email.length>160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error('INVALID');
  if (!Object.prototype.hasOwnProperty.call(METHODS,data.method) || !Object.prototype.hasOwnProperty.call(FORMATS,data.format)) throw new Error('INVALID');
  var digits=data.contact.replace(/\D/g,'');
  var phone=/^\+?[\d\s().-]+$/.test(data.contact) && digits.length>=10 && digits.length<=15;
  var handle=data.method==='telegram' && /^@[a-zA-Z0-9_]{3,32}$/.test(data.contact);
  if (data.contact.length>80 || (!phone && !handle) || COURSES.indexOf(data.course)<0) throw new Error('INVALID');
  if (!/^\/(?:prestige-code(?:-site)?\/)?(?:index\.html|scratch\.html|minecraft\.html|roblox\.html|unity\.html|ai-programming\.html|ai-games\.html)?$/.test(data.page)) throw new Error('INVALID');
  data.page=data.page.replace(/^\/prestige-code(?:-site)?\//,'/');
  ATTRIBUTION.forEach(function(key) {
    var value=input[key] == null ? '' : input[key];
    if (typeof value !== 'string' || value.length>(key==='landing_page' ? 240 : 160) || /[\x00-\x1f\x7f]/.test(value)) throw new Error('INVALID');
    data[key]=value;
  });
  return data;
}

function doPost(event) {
  var lock=LockService.getScriptLock();
  try {
    if (!event || !event.postData || event.postData.contents.length>6000) return json_({ok:false,code:'INVALID'});
    var data=validate_(event.parameter || {});
    if (properties_().getProperty('INTAKE_ENABLED')!=='true') return json_({ok:false,code:'NOT_CONFIGURED'});
    if (!lock.tryLock(15000)) return json_({ok:false,code:'BUSY'});
    var sheet=sheet_();
    var row=findRow_(sheet,data.requestId);
    if (row) {
      var storedReceipt=sheet.getRange(row,18).getValue();
      return json_({ok:storedReceipt===hash_(data.receipt),accepted:storedReceipt===hash_(data.receipt),id:data.requestId});
    }
    var rateKey='contact_'+hash_(data.contact.toLowerCase());
    var cache=CacheService.getScriptCache();
    if (cache.get(rateKey)) return json_({ok:false,code:'RATE_LIMIT'});
    var now=new Date();
    row=Math.max(HEADER_ROW+1,sheet.getLastRow()+1);
    if (row>sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(),100);
    var values=[now,literal_(data.name),literal_(data.email),METHODS[data.method],literal_(data.contact),data.course,FORMATS[data.format],'Новая','Ожидает',WEBSITE+data.page,data.requestId,0,now,'','',now,hash_(data.receipt)];
    values=values.concat(ATTRIBUTION.map(function(key) { return literal_(data[key]); }));
    sheet.getRange(row,START_COLUMN,1,HEADERS.length).setValues([values]);
    sheet.getRange(row,2).setNumberFormat('dd.MM.yyyy HH:mm');
    sheet.getRange(row,17).setNumberFormat('dd.MM.yyyy HH:mm');
    SpreadsheetApp.flush();
    cache.put(rateKey,'1',60);
    // Saving is the acceptance point. Telegram failures never discard the lead.
    deliverTelegram_(sheet,row);
    return json_({ok:true,accepted:true,id:data.requestId});
  } catch (error) {
    // Do not log request bodies, contact details, token-bearing URLs or raw exceptions.
    var code=error && error.message==='INVALID' ? 'INVALID' : 'TEMPORARY_ERROR';
    return json_({ok:false,code:code});
  } finally { if (lock.hasLock()) lock.releaseLock(); }
}

function doGet(event) {
  var input=(event && event.parameter) || {};
  if (input.action!=='status') return json_({service:'prestige-intake',ready:properties_().getProperty('INTAKE_ENABLED')==='true'});
  if (!/^prestigeLead_[a-f0-9]{32}$/.test(input.callback || '') || !/^[a-f0-9]{32}$/.test(input.requestId || '') || !/^[a-f0-9]{32}$/.test(input.receipt || '')) return json_({ok:false});
  var accepted=false;
  try {
    var sheet=sheet_();
    var row=findRow_(sheet,input.requestId);
    accepted=!!row && sheet.getRange(row,18).getValue()===hash_(input.receipt);
  } catch (error) { accepted=false; }
  // Read-only acknowledgement contains no personal data. It works across domains.
  return ContentService.createTextOutput(input.callback+'('+JSON.stringify({id:input.requestId,accepted:accepted})+');').setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function telegram_(method,payload) {
  var token=properties_().getProperty('TELEGRAM_BOT_TOKEN');
  if (!token || !/^\d+:[A-Za-z0-9_-]+$/.test(token)) throw new Error('TG_CONFIG');
  var response;
  try {
    response=UrlFetchApp.fetch('https://api.telegram.org/bot'+token+'/'+method,{method:'post',contentType:'application/json',payload:JSON.stringify(payload || {}),muteHttpExceptions:true});
  } catch (error) { throw new Error('TG_NETWORK'); }
  var body;
  try { body=JSON.parse(response.getContentText()); } catch (error) { throw new Error('TG_RESPONSE'); }
  if (response.getResponseCode()!==200 || !body.ok) throw new Error('TG_HTTP_'+response.getResponseCode());
  return body.result;
}
function deliverTelegram_(sheet,row) {
  var values=sheet.getRange(row,START_COLUMN,1,HEADERS.length).getValues()[0];
  if (values[8]==='Отправлено') return;
  var attempts=Number(values[11]) || 0;
  if (attempts>=MAX_ATTEMPTS) return;
  var chatId=properties_().getProperty('TELEGRAM_CHAT_ID');
  try {
    if (!chatId) throw new Error('TG_CONFIG');
    var message=['Новая заявка Prestige.code','ID: '+values[10],'Дата: '+Utilities.formatDate(new Date(values[0]),'Europe/Moscow','dd.MM.yyyy HH:mm'),'Имя: '+text_(values[1]),'Почта: '+text_(values[2]),'Как связаться: '+values[3],'Контакт: '+text_(values[4]),'Курс: '+values[5],'Формат: '+values[6],'Страница: '+values[9]].join('\n');
    message+='\nИсточник: '+text_(values[17] || 'direct_or_unknown');
    if (values[20]) message+='\nКампания: '+text_(values[20]);
    if (values[21]) message+='\nОбъявление / ссылка: '+text_(values[21]);
    var result=telegram_('sendMessage',{chat_id:chatId,text:message,link_preview_options:{is_disabled:true}});
    sheet.getRange(row,10).setValue('Отправлено');
    sheet.getRange(row,13,1,4).setValues([[attempts+1,'',String(result.message_id),'']]);
  } catch (error) {
    var code=/^TG_(CONFIG|NETWORK|RESPONSE|HTTP_\d+)$/.test(error.message || '') ? error.message : 'TG_ERROR';
    var nextAttempts=code==='TG_CONFIG' ? attempts : attempts+1;
    var retryDate=new Date(Date.now()+Math.min(3600,Math.pow(2,Math.min(nextAttempts,6))*60)*1000);
    sheet.getRange(row,10).setValue(nextAttempts>=MAX_ATTEMPTS ? 'Ошибка' : 'Ожидает');
    sheet.getRange(row,13,1,4).setValues([[nextAttempts,nextAttempts>=MAX_ATTEMPTS ? '' : retryDate,'',code]]);
  }
}

function retryTelegram() {
  var lock=LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    var sheet=sheet_();
    var last=sheet.getLastRow();
    if (last<=HEADER_ROW) return;
    var values=sheet.getRange(HEADER_ROW+1,10,last-HEADER_ROW,7).getValues();
    var processed=0;
    values.forEach(function(value,index) {
      if (processed>=15 || value[0]!=='Ожидает' || Number(value[3])>=MAX_ATTEMPTS) return;
      if (value[4] && new Date(value[4]).getTime()>Date.now()) return;
      deliverTelegram_(sheet,index+HEADER_ROW+1); processed++;
    });
  } finally { lock.releaseLock(); }
}

// Run once from the Apps Script editor after entering the private properties.
function finishSetup() {
  var props=properties_();
  var sheet=sheet_();
  var bot=telegram_('getMe',{});
  if ((bot.username || '').toLowerCase()!=='prestigecoderequestbot') throw new Error('Выбран другой бот. Проверьте токен.');
  if (!props.getProperty('TELEGRAM_CHAT_ID')) {
    var webhook=telegram_('getWebhookInfo',{});
    if (webhook.url) throw new Error('У бота уже настроен webhook. Нужен отдельный разбор настройки.');
    var updates=telegram_('getUpdates',{limit:100,timeout:0,allowed_updates:['message']});
    var chats={};
    updates.forEach(function(update) {
      var message=update.message;
      if (message && message.chat && message.chat.type==='private' && /^\/start(?:\s|$)/.test(message.text || '')) chats[String(message.chat.id)]=true;
    });
    var ids=Object.keys(chats);
    if (ids.length!==1) throw new Error('Откройте бота, нажмите Запустить. Если личных чатов несколько, укажите TELEGRAM_CHAT_ID вручную.');
    props.setProperty('TELEGRAM_CHAT_ID',ids[0]);
  }
  sheet.getParent().setSpreadsheetTimeZone('Europe/Moscow');
  sheet.getRange(HEADER_ROW,START_COLUMN,1,HEADERS.length).setValues([HEADERS]);
  sheet.getRange(HEADER_ROW,START_COLUMN,1,HEADERS.length).setBackground('#f2f2f2').setFontWeight('bold').setWrap(true);
  sheet.setFrozenRows(5); sheet.setFrozenColumns(3); sheet.hideColumns(12,7);
  var filter=sheet.getFilter();
  if (filter) {
    var previous=filter.getRange();
    var criteria={};
    for (var col=previous.getColumn();col<=previous.getLastColumn();col++) {
      var criterion=filter.getColumnFilterCriteria(col);
      if (criterion) criteria[col]=criterion;
    }
    filter.remove();
    filter=sheet.getRange(HEADER_ROW,START_COLUMN,sheet.getMaxRows()-HEADER_ROW+1,HEADERS.length).createFilter();
    Object.keys(criteria).forEach(function(col) {
      if (Number(col)>=START_COLUMN && Number(col)<START_COLUMN+HEADERS.length) filter.setColumnFilterCriteria(Number(col),criteria[col]);
    });
  } else sheet.getRange(HEADER_ROW,START_COLUMN,sheet.getMaxRows()-HEADER_ROW+1,HEADERS.length).createFilter();
  sheet.getRange(6,9,sheet.getMaxRows()-5,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Новая','Связались','Записан','Закрыта'],true).build());
  var exists=ScriptApp.getProjectTriggers().some(function(trigger) { return trigger.getHandlerFunction()==='retryTelegram'; });
  if (!exists) ScriptApp.newTrigger('retryTelegram').timeBased().everyMinutes(5).create();
  props.setProperty('INTAKE_ENABLED','true');
  return 'Готово: таблица и личные уведомления подключены.';
}

function sendSetupTest() {
  telegram_('sendMessage',{chat_id:properties_().getProperty('TELEGRAM_CHAT_ID'),text:'Проверка Prestige.code: уведомления о заявках подключены.',link_preview_options:{is_disabled:true}});
}
