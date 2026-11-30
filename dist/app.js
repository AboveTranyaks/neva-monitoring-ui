const currentOperator = 'Смирнов А.С.';
const dispatchReasons=['Предоплаченная дислокация','Неисправность оборудования','Не смонтирован','По просьбе х/о','По просьбе менеджера','Объект не ставится под охрану или охрана невозможна'];
const alarms = [
  {time:'11:04',number:'14933',name:'Магазин Север',address:'Краснодар, ул. Северная, 102',event:'Тревожная кнопка',alarmType:'КТС',category:7,status:'new',statusLabel:'КТС',operator:'—',elapsedSec:38,critical:true,note:'Позвонить ответственному лицу',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС',coords:'45.0402,38.9760'},
  {time:'11:00',number:'14919',name:'Кабинет разработчиков ПО ХБ Нева',address:'Краснодар, ул. Пашковская, 74, кабинет 306',event:'Датчик движения',status:'mine',statusLabel:'В РАБОТЕ',operator:'Смирнов А.С.',elapsedSec:282,critical:false,note:'При тревоге отвечаем и всё',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС • Мониторинг ПС',coords:'45.032954,38.971944'},
  {time:'10:58',number:'12844',name:'Ритейл Плюс',address:'Краснодар, ул. Красная, 176',event:'Открытие двери',status:'gbr',statusLabel:'ГБР-7 НАПРАВЛЕНА',operator:'Иванов И.И.',elapsedSec:375,critical:true,note:'Главный вход',panel:'Краснодар',section:'Раздел 2',services:'Охрана ОС',coords:'45.0448,38.9764'},
  {time:'10:52',number:'11307',name:'Склад Юг',address:'Краснодар, ул. Уральская, 97',event:'Пожарный шлейф',status:'work',statusLabel:'ЗВОНОК КЛИЕНТУ',operator:'Петров А.В.',elapsedSec:561,critical:true,note:'Проверить пожарный датчик',panel:'Краснодар',section:'Раздел 1',services:'Мониторинг ПС',coords:'45.0196,39.0432'},
  {time:'10:49',number:'10255',name:'Аптека Нева',address:'Краснодар, ул. Ставропольская, 205',event:'Снятие под принуждением',status:'new',statusLabel:'НОВАЯ / НЕ ВЗЯТА',operator:'—',elapsedSec:723,critical:true,note:'Связаться с заведующей',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС',coords:'45.0187,39.0064'},
  {time:'10:24',number:'14802',name:'ЖК Солнечный',address:'Краснодар, ул. Восточная, 18',event:'Датчик движения',status:'work',statusLabel:'В РАБОТЕ',operator:'Кузнецов Д.М.',elapsedSec:916,critical:false,note:'Квартира 42',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС',coords:'45.0550,39.0200'},
  {time:'10:18',number:'15677',name:'Офис Парус',address:'Краснодар, ул. Одесская, 48',event:'Открытие двери',status:'new',statusLabel:'НОВАЯ / НЕ ВЗЯТА',operator:'—',elapsedSec:1045,critical:true,note:'Проверить вход',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС',coords:'45.0477,38.9877'},
  {time:'10:12',number:'12311',name:'Склад Запад',address:'Краснодар, ул. Калинина, 1',event:'Тревожная кнопка',status:'work',statusLabel:'В РАБОТЕ',operator:'Сидорова Е.С.',elapsedSec:1330,critical:true,note:'Задние ворота',panel:'Краснодар',section:'Раздел 2',services:'Охрана ОС',coords:'45.0520,38.9321'},
  {time:'09:55',number:'9775',name:'Производство 1',address:'Краснодар, ул. Дзержинского, 80',event:'Потеря связи',status:'gbr',statusLabel:'ГБР-2 НАПРАВЛЕНА',operator:'Иванов И.И.',elapsedSec:1716,critical:true,note:'Проверить питание прибора',panel:'Краснодар',section:'Раздел 1',services:'Охрана ОС • Мониторинг ПС',coords:'45.0762,38.9751'}
];
const gbrUnits = [
  {id:'ГБР-2',crew:'Ковалёв П.Н.',distance:'5,8 км',eta:'12 мин',role:'Основная ГБР',state:'Свободен',phone:'+78615550000'},
  {id:'ГБР-7',crew:'Мельников Р.С.',distance:'7,4 км',eta:'16 мин',role:'Резервная',state:'Свободен',phone:'+78615550007'},
  {id:'ГБР-4',crew:'Захаров Д.В.',distance:'11,2 км',eta:'—',role:'Резервная',state:'ДТП',phone:'+78615550004'},
  {id:'ГБР-9',crew:'—',distance:'—',eta:'—',role:'Резервная',state:'Отсутствует',phone:''}
];
const completedReports = [
  {number:'13540',name:'Ломбард Центральный',address:'Краснодар, ул. Красная, 88',event:'Тревожная кнопка',operator:'Иванов И.И.',completedAt:'23.09.2026, 12:42:18',result:'Объект осмотрен, угрозы не обнаружено.',operatorComment:'Сотрудник подтвердил случайное нажатие КТС.',panel:'Краснодар',section:'Раздел 1',category:10,administrator:'А 03',manager:'Орлова Елена Сергеевна',gbr:'ГБР-2 • экипаж Ковалёв П.Н.',chronology:[{time:'12:31:04',event:'Получена тревога КТС',operator:'Система',details:'Кнопка 1'},{time:'12:31:12',event:'Тревога принята в работу',operator:'Иванов И.И.',details:'Оператор назначен ответственным'},{time:'12:31:24',event:'ГБР направлена',operator:'Иванов И.И.',details:'ГБР-2 • экипаж Ковалёв П.Н.'},{time:'12:42:18',event:'Тревога завершена',operator:'Иванов И.И.',details:'Угрозы не обнаружено'}]},
  {number:'11682',name:'Магазин Электро',address:'Краснодар, ул. Московская, 63',event:'Датчик движения',operator:'Петров А.В.',completedAt:'23.09.2026, 11:18:44',result:'Ложное срабатывание.',operatorComment:'Ответственное лицо подтвердило проведение работ.',panel:'Краснодар',section:'Раздел 2',category:7,administrator:'А 08',manager:'Крылов Андрей Игоревич',gbr:'Не направлялась',chronology:[{time:'11:12:03',event:'Сработал датчик движения',operator:'Система',details:'Шлейф 3'},{time:'11:12:22',event:'Тревога принята в работу',operator:'Петров А.В.',details:'Оператор назначен ответственным'},{time:'11:15:10',event:'Звонок ответственному лицу',operator:'Петров А.В.',details:'Проведение работ подтверждено'},{time:'11:18:44',event:'Тревога завершена',operator:'Петров А.В.',details:'Ложное срабатывание'}]}
];
const operatorStats = [
  {date:'2026-09-23',name:'Смирнов А.С.',start:'08:00',end:'16:32',workSec:27480,breakSec:1380,lunchSec:1800,alarms:12},
  {date:'2026-09-23',name:'Иванов И.И.',start:'08:02',end:'16:41',workSec:28020,breakSec:960,lunchSec:1860,alarms:15},
  {date:'2026-09-23',name:'Петров А.В.',start:'09:00',end:'17:24',workSec:27060,breakSec:1200,lunchSec:1980,alarms:9},
  {date:'2026-09-23',name:'Сидорова Е.С.',start:'07:58',end:'16:17',workSec:26700,breakSec:1500,lunchSec:1680,alarms:11},
  {date:'2026-09-22',name:'Смирнов А.С.',start:'08:01',end:'16:20',workSec:26820,breakSec:1260,lunchSec:1860,alarms:10},
  {date:'2026-09-22',name:'Иванов И.И.',start:'08:05',end:'16:46',workSec:28140,breakSec:1020,lunchSec:1860,alarms:14},
  {date:'2026-09-22',name:'Петров А.В.',start:'09:02',end:'17:28',workSec:27360,breakSec:1140,lunchSec:1860,alarms:8},
  {date:'2026-09-22',name:'Сидорова Е.С.',start:'07:55',end:'16:14',workSec:26640,breakSec:1440,lunchSec:1740,alarms:13}
];
let selected = alarms[3];
let filter = 'all';
let pinnedAlarmNumbers = new Set();
try{pinnedAlarmNumbers=new Set(JSON.parse(localStorage.getItem('neva-pinned-alarms')||'[]'));}catch(error){}
let shiftMode = 'off';
let shiftStartedAt = null;
let shiftTotalSec = 0;
let shiftWorkSec = 0;
let shiftModeSec = 0;
let shiftPauseSec = 0;
let shiftBreakSec = 0;
let shiftLunchSec = 0;
let shiftFinished = false;
let lastMouseActivityAt = Date.now();
let autoIdleBreak = false;
const idleBreakAfterMs = 3 * 60 * 1000;
const operatorPresenceStartedAt = Date.now();
let nextIncomingAlarmNumber = 16001;
let historySortDirection = 'asc';
let stateSortDirection = null;
let history = [
  {alarmNumber:'11307',tone:'red',date:'2026-08-04',time:'11:00:19',event:'Тревога принята оператором',operator:'Петров А.В.',details:'Принята в работу'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-04',time:'11:00:05',event:'Сработал пожарный шлейф',operator:'Система',details:'Шлейф 1 • пожарный датчик'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-04',time:'11:00:11',event:'Норма тревоги',operator:'Система',details:'Восстановление пожарного шлейфа 1'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-04',time:'10:58:12',event:'Объект взят под охрану',operator:'Система',details:'Раздел 1'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-04',time:'08:03:21',event:'Объект снят с охраны',operator:'Система',details:'Пользователь 12'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-04',time:'08:00:00',event:'Плановое тестирование связи',operator:'Система',details:'Канал связи в норме'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-03',time:'20:01:44',event:'Объект взят под охрану',operator:'Система',details:'Раздел 1'},
  {alarmNumber:'11307',tone:'gray',date:'2026-08-03',time:'09:12:08',event:'Проверка канала связи',operator:'Система',details:'Успешно'}
];
const $ = id => document.getElementById(id);
function applyTheme(theme){
  const dark=theme==='dark';
  document.body.classList.toggle('dark-theme',dark);
  const toggle=$('themeToggle');
  if(toggle){toggle.setAttribute('aria-pressed',String(dark));toggle.querySelector('i').textContent=dark?'Вкл.':'Выкл.';toggle.querySelector('span').textContent=dark?'☾':'◐';}
  document.documentElement.style.colorScheme=dark?'dark':'light';
}
function applyCustomBackground(dataUrl){
  const hasBackground=Boolean(dataUrl);
  document.body.classList.toggle('custom-background',hasBackground);
  document.body.style.setProperty('--custom-background-image',hasBackground?`url("${dataUrl}")`:'none');
  const preview=$('backgroundPreview');
  if(preview){preview.classList.toggle('has-image',hasBackground);preview.style.backgroundImage=hasBackground?`url("${dataUrl}")`:'none';preview.querySelector('span').textContent=hasBackground?'Выбранный фон':'Фон не выбран';}
  const remove=$('removeBackgroundBtn');if(remove)remove.disabled=!hasBackground;
}
function applyWindowTransparency(value){
  const transparency=Math.max(0,Math.min(75,Number(value)||0));
  const opacity=(100-transparency)/100;
  document.documentElement.style.setProperty('--window-opacity',opacity.toFixed(2));
  document.documentElement.style.setProperty('--window-content-opacity',Math.min(.96,opacity+.18).toFixed(2));
  const slider=$('windowTransparency'),output=$('windowTransparencyValue');
  if(slider)slider.value=String(transparency);
  if(output)output.textContent=`${transparency}%`;
}
const fontSizeSetting=document.createElement('div');
fontSizeSetting.className='window-transparency interface-font-size';
fontSizeSetting.innerHTML='<div><label for="interfaceFontSize">Размер текста</label><output id="interfaceFontSizeValue" for="interfaceFontSize">100%</output></div><input id="interfaceFontSize" type="range" min="100" max="150" step="5" value="100" aria-label="Размер текста в программе">';
document.querySelector('.background-actions').before(fontSizeSetting);
function applyInterfaceFontSize(value){
  const size=Math.max(100,Math.min(150,Number(value)||100));
  document.documentElement.style.zoom=String(size/100);
  const slider=$('interfaceFontSize'),output=$('interfaceFontSizeValue');
  if(slider)slider.value=String(size);
  if(output)output.textContent=`${size}%`;
}
let savedTheme='light';
try{savedTheme=localStorage.getItem('neva-theme')||'light';}catch(error){}
applyTheme(savedTheme);
let savedBackground='';
try{savedBackground=localStorage.getItem('neva-background')||'';}catch(error){}
applyCustomBackground(savedBackground);
let savedWindowTransparency=45;
try{savedWindowTransparency=Number(localStorage.getItem('neva-window-transparency')??45);}catch(error){}
applyWindowTransparency(savedWindowTransparency);
let savedInterfaceFontSize=100;
try{savedInterfaceFontSize=Number(localStorage.getItem('neva-interface-font-size')??100);}catch(error){}
applyInterfaceFontSize(savedInterfaceFontSize);
const statusClass = a => a.status === 'new' ? 'new' : a.status === 'complete' ? 'complete' : '';
const formatElapsed = seconds => {
  const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
  return h ? `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
};
const formatShift = seconds => `${String(Math.floor(seconds/3600)).padStart(2,'0')}:${String(Math.floor((seconds%3600)/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
function sortedAlarms(list) {
  return [...list].sort((a,b) => {
    if(stateSortDirection){
      const stateCompare=alarmStateLabel(a).localeCompare(alarmStateLabel(b),'ru',{sensitivity:'base'});
      if(stateCompare)return stateSortDirection==='asc'?stateCompare:-stateCompare;
    }
    const aPinned=pinnedAlarmNumbers.has(a.number),bPinned=pinnedAlarmNumbers.has(b.number);
    if(aPinned!==bPinned)return aPinned?-1:1;
    const aKts=isKts(a), bKts=isKts(b);
    if(aKts!==bKts)return aKts?-1:1;
    if (a.status === 'new' && b.status !== 'new') return -1;
    if (a.status !== 'new' && b.status === 'new') return 1;
    return b.elapsedSec - a.elapsedSec;
  });
}
function isKts(alarm){return alarm.alarmType==='КТС'||/тревожная кнопка|ктс/i.test(alarm.event);}
function alarmPriority(alarm){
  if(isKts(alarm))return{level:'high',label:'ВЫСОКИЙ'};
  const category=Number(alarm.category||2);
  const context=`${alarm.event||''} ${alarm.name||''} ${alarm.note||''} ${alarm.services||''}`;
  const requiresAttention=/пожар|дым|газ|принужден|нападен|разбити|удар|вскрыт/i.test(context);
  const importantObject=[1,7,10].includes(category)||/банк|ломбард|ювелир|банкомат|аптек|клиник/i.test(alarm.name||'');
  return requiresAttention||importantObject?{level:'medium',label:'СРЕДНИЙ'}:{level:'low',label:'НИЗКИЙ'};
}
function monitoringSystem(alarm){const systems=[{code:'F',name:'Феникс',className:'fenix'},{code:'A',name:'Андромеда',className:'andromeda'},{code:'M',name:'Мираж',className:'mirazh'}];return systems[Math.abs(Number(alarm.number)||0)%systems.length];}
function pultNumberMarkup(alarm){const system=monitoringSystem(alarm);return '<small class="pult-number"><span>'+alarm.number+'</span><b class="monitoring-system '+system.className+'" title="Система '+system.name+'" aria-label="Система '+system.name+'">'+system.code+'</b></small>';}
function savePinnedAlarms(){try{localStorage.setItem('neva-pinned-alarms',JSON.stringify([...pinnedAlarmNumbers]));}catch(error){}}
function toggleAlarmPin(number){if(pinnedAlarmNumbers.has(number))pinnedAlarmNumbers.delete(number);else pinnedAlarmNumbers.add(number);savePinnedAlarms();renderRows();toast(pinnedAlarmNumbers.has(number)?'Тревога закреплена вверху':'Тревога откреплена');}
const callResultTypes={
  arrival:{label:'Клиент прибудет на объект',instruction:'Ожидайте прибытия ответственного лица и контролируйте объект.',icon:'assets/call-arrival.png',answered:true},
  dispatch:{label:'Выставить дислокацию',instruction:'Оператору необходимо направить ближайшую ГБР.',icon:'assets/call-dispatch.png',answered:true},
  noDispatch:{label:'Дислокацию не выставлять',instruction:'Выезд ГБР не требуется. Зафиксируйте подтверждение клиента.',icon:'assets/call-no-dispatch.png',answered:true},
  noAnswer:{label:'Не дозвонились',instruction:'Повторите попытку или свяжитесь с оператором колл-центра.',icon:'assets/call-no-answer.png',answered:false},
  operator:{label:'Связаться с оператором',instruction:'Клиенту нужна связь с оператором. Продолжите обработку вручную.',icon:'assets/call-operator.png',answered:true}
};
function callResultTypeForTemplate(template){if(template==='Дислокация')return'dispatch';if(template==='Пожарка')return'arrival';if(template==='Тампер')return'noDispatch';if(template==='7-11')return'operator';if(template==='no_signal_ai')return'noAnswer';return'arrival';}
function alarmStateLabel(alarm){return alarm.statusLabel.replace(/\s+НАПРАВЛЕН(?:А|Ы)$/i,'');}
function callResultMarkup(alarm){if(!alarm.callResults?.length)return`<span class="status ${statusClass(alarm)}">${alarmStateLabel(alarm)}</span>`;const primary=alarm.callResults[0],type=callResultTypes[primary.type];return`<span class="call-result-trigger" tabindex="0" aria-label="${type.label}"><img src="${type.icon}" alt="${type.label}"><span class="call-result-popup"><strong>Результаты звонков</strong>${alarm.callResults.map(result=>{const item=callResultTypes[result.type];return`<span class="call-result-popup-row ${item.answered?'answered':'missed'}"><img src="${item.icon}" alt=""><span><b>${result.phone}</b><small>${result.name}</small><em>${item.label}</em></span></span>`;}).join('')}</span></span>`;}
function renderOperatorList(){
  const elapsed=Math.floor((Date.now()-operatorPresenceStartedAt)/1000);
  const currentMode=shiftMode==='break'||shiftMode==='lunch'?shiftMode:null;
  const currentState=currentMode?`<span class="operator-mode ${currentMode}">● ${currentMode==='break'?'Перерыв':'Обед'} <time>${formatShift(shiftModeSec)}</time></span>`:'<span class="online">● Онлайн</span>';
  const assigned=alarms.filter(item=>item.operator===currentOperator&&item.status!=='complete').length;
  const alarmCount=name=>alarms.filter(item=>item.operator===name&&item.status!=='complete').length;
  const countLabel=name=>{const count=alarmCount(name);return count?`${count} ${count===1?'тревога':count<5?'тревоги':'тревог'}`:'Свободен';};
  $('operatorList').innerHTML=`<li data-name="смирнов"><span class="avatar">СА</span><b>Смирнов А.С.</b>${currentState}<em>${countLabel('Смирнов А.С.')}</em></li><li data-name="иванов"><span class="avatar">ИИ</span><b>Иванов И.И.</b><span class="online">● Онлайн</span><em>${countLabel('Иванов И.И.')}</em></li><li data-name="петров"><span class="avatar">ПА</span><b>Петров А.В.</b><span class="operator-mode lunch">● Обед <time>${formatShift(1122+elapsed)}</time></span><em>${countLabel('Петров А.В.')}</em></li><li data-name="сидорова"><span class="avatar">СЕ</span><b>Сидорова Е.С.</b><span class="operator-mode break">● Перерыв <time>${formatShift(435+elapsed)}</time></span><em>${countLabel('Сидорова Е.С.')}</em></li>`;
  const q=$('operatorSearch').value.trim().toLowerCase();
  document.querySelectorAll('#operatorList li').forEach(li=>li.hidden=!li.dataset.name.includes(q));
}
function addIncomingAlarm(){
  const samples=[
    {name:'Банк Центральный',address:'Краснодар, ул. Красная, 45',event:'Тревожная кнопка',alarmType:'КТС',category:10,note:'Главный зал',services:'Охрана ОС'},
    {name:'Магазин Восток',address:'Краснодар, ул. Сормовская, 12',event:'Датчик движения',category:5,note:'Торговый зал',services:'Охрана ОС'},
    {name:'Офис Альфа',address:'Краснодар, ул. Коммунаров, 81',event:'Открытие двери',category:2,note:'Проверить вход',services:'Охрана ОС'},
    {name:'Склад Северный',address:'Краснодар, ул. Ростовское шоссе, 18',event:'Пожарный шлейф',category:2,note:'Проверить пожарный датчик',services:'Мониторинг ПС'},
    {name:'Ломбард Гарант',address:'Краснодар, ул. Тургенева, 138',event:'Тревожная кнопка',alarmType:'КТС',category:7,note:'Кассовая зона',services:'Охрана ОС'},
    {name:'Аптека Здоровье',address:'Краснодар, ул. Российская, 72',event:'Снятие под принуждением',category:5,note:'Связаться с заведующей',services:'Охрана ОС'},
    {name:'Банкомат Кубань',address:'Краснодар, ул. Северная, 326',event:'Датчик удара',category:10,note:'Зона банкомата',services:'Охрана ОС'},
    {name:'ТехноМаркет',address:'Краснодар, ул. Уральская, 79',event:'Разбитие стекла',category:7,note:'Витрина у входа',services:'Охрана ОС'},
    {name:'Ювелирный салон Алмаз',address:'Краснодар, ул. Красных Партизан, 152',event:'Тревожная кнопка',alarmType:'КТС',category:10,note:'Торговый зал',services:'Охрана ОС'},
    {name:'Клиника Медлайн',address:'Краснодар, ул. Зиповская, 31',event:'Датчик движения',category:2,note:'Первый этаж',services:'Охрана ОС'},
    {name:'Автосалон Премьер',address:'Краснодар, ул. Дзержинского, 231',event:'Открытие ворот',category:5,note:'Сервисная зона',services:'Охрана ОС'},
    {name:'Ресторан Южный',address:'Краснодар, ул. Кубанская Набережная, 39',event:'Пожарный шлейф',category:2,note:'Кухня',services:'Мониторинг ПС'}
  ];
  const sequence=nextIncomingAlarmNumber-16001,sample=samples[sequence%samples.length],cycle=Math.floor(sequence/samples.length),now=new Date(),number=String(nextIncomingAlarmNumber++);
  const object={...sample,name:cycle?`${sample.name} • корпус ${cycle+1}`:sample.name,address:cycle?`${sample.address}, корпус ${cycle+1}`:sample.address};
  alarms.push({...object,time:now.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}),number,status:'new',statusLabel:object.alarmType==='КТС'?'КТС':'НОВАЯ / НЕ ВЗЯТА',operator:'—',elapsedSec:0,critical:true,panel:'Краснодар',section:'Раздел 1',coords:'45.0355,38.9753'});
  renderRows();renderOperatorList();toast(`Новая тревога: ${object.name}`);
}
function renderRows() {
  const q = $('alarmSearch').value.trim().toLowerCase();
  if(filter==='complete'){
    const reports=completedReports.filter(report=>`${report.number} ${report.name} ${report.address} ${report.event}`.toLowerCase().includes(q));
    $('alarmRows').innerHTML=reports.map(report=>`<tr class="complete" data-report-number="${report.number}" tabindex="0"><td></td><td><strong>${report.completedAt.split(', ')[1]||'—'}</strong>${pultNumberMarkup(report)}</td><td>${report.name}</td><td class="address-cell"><span title="${report.address}">${report.address}</span></td><td>${report.event}</td><td><span class="status complete">ЗАВЕРШЕНА</span></td><td>Отчёт ›</td><td>${report.operator}</td><td>—</td></tr>`).join('');
    document.querySelectorAll('#alarmRows tr').forEach(row=>{const open=()=>openCompletedReport(row.dataset.reportNumber);row.addEventListener('click',open);row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
    updateAlarmCounts();applyAlarmActionAvailability();return;
  }
  const rows = sortedAlarms(alarms.filter(a => filter === 'all' || (filter === 'new' && a.status === 'new') || (filter === 'mine' && a.operator === currentOperator)).filter(a => `${a.number} ${a.name} ${a.address} ${a.event}`.toLowerCase().includes(q)));
  $('alarmRows').innerHTML = rows.map(a => {const newKts=isKts(a)&&a.status==='new',pinned=pinnedAlarmNumbers.has(a.number),leftStatus=a.status==='new'?(newKts?'КТС':'НОВАЯ'):'—',state=a.status==='new'?`<button class="take-alarm-row" data-number="${a.number}">Взять тревогу</button>`:callResultMarkup(a);return `<tr class="${a.status} ${newKts?'kts':''} ${pinned?'pinned':''} ${a.number===selected.number?'selected':''}" data-number="${a.number}" tabindex="0"><td class="pin-cell"><button class="pin-alarm ${pinned?'active':''}" data-pin-number="${a.number}" aria-pressed="${pinned}" title="${pinned?'Открепить тревогу':'Закрепить тревогу'}">📌</button></td><td><strong>${a.time}</strong>${pultNumberMarkup(a)}</td><td>${a.name}</td><td class="address-cell"><span title="${a.address}">${a.address}</span></td><td>${a.event}</td><td><span class="status ${statusClass(a)} ${newKts?'kts':''}">${leftStatus}</span></td><td class="alarm-state-cell">${state}</td><td>${a.operator}</td><td class="timer ${a.status==='new'&&a.elapsedSec>600?'critical':''}">${formatElapsed(a.elapsedSec)}</td></tr>`;}).join('');
  document.querySelectorAll('#alarmRows tr').forEach(row => { const choose = () => selectAlarm(row.dataset.number); row.addEventListener('click',choose); row.addEventListener('keydown',e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();} }); });
  document.querySelectorAll('.take-alarm-row').forEach(button=>button.addEventListener('click',e=>{e.stopPropagation();const alarm=alarms.find(item=>item.number===button.dataset.number);acceptAlarm(alarm);}));
  document.querySelectorAll('.pin-alarm').forEach(button=>button.addEventListener('click',e=>{e.stopPropagation();toggleAlarmPin(button.dataset.pinNumber);}));
  updateAlarmCounts();applyAlarmActionAvailability();
}
function updateAlarmCounts(){
  const newCount=alarms.filter(a=>a.status==='new').length;
  const workCount=alarms.filter(a=>a.status==='mine'||a.status==='work').length;
  const gbrCount=alarms.filter(a=>a.status==='gbr').length;
  const overdueCount=alarms.filter(a=>a.status==='new'&&a.elapsedSec>=15*60).length;
  $('totalCount').textContent = alarms.length;
  $('unclaimedCount').textContent = newCount;
  $('newCount').textContent = newCount;
  $('workCount').textContent = workCount;
  $('gbrCount').textContent = gbrCount;
  $('overdueCount').textContent = overdueCount;
  document.querySelector('.filters button[data-filter="all"] span').textContent=`(${alarms.length})`;
  document.querySelector('.filters button[data-filter="new"] span').textContent=`(${newCount})`;
  document.querySelector('.filters button[data-filter="mine"] span').textContent=`(${alarms.filter(a=>a.operator===currentOperator).length})`;
  document.querySelector('.filters button[data-filter="complete"] span').textContent=`(${completedReports.length})`;
}
function selectAlarm(number) { selected = alarms.find(a => a.number === number); renderRows(); renderDetail(); }
function mapUrl(a) { const [lat,lon] = a.coords.split(','); return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`; }
function renderDetail() {
  const priority=alarmPriority(selected);
  $('alarmBanner').classList.remove('priority-high','priority-medium','priority-low');
  $('alarmBanner').classList.add(`priority-${priority.level}`);
  $('alarmBanner').classList.toggle('alert',priority.level==='high');
  $('alarmPriority').textContent=priority.label;
  $('bannerNumber').textContent=selected.number; $('objectNumber').textContent=selected.number; $('footerNumber').textContent=selected.number;
  $('objectName').textContent=selected.name; $('objectAddress').textContent=selected.address; $('footerAddress').textContent=selected.address; $('objectNote').textContent=selected.note; $('objectPanel').textContent=selected.panel; $('objectSection').textContent=selected.section; const category=selected.category||([14933,12844,9775].includes(Number(selected.number))?7:2); $('objectCategory').textContent=category; $('objectCategory').classList.toggle('important',[1,7,10].includes(category)); $('objectCategoryHint').textContent=[1,7,10].includes(category)?'Важный объект':'Стандартный объект'; $('objectAdministrator').textContent=selected.administrator||'А 01'; $('objectManager').textContent=selected.manager||'Соколова Марина Викторовна'; $('objectServices').textContent=selected.services; $('elapsed').textContent=formatElapsed(selected.elapsedSec);
  $('acceptBtn').hidden=selected.status!=='new'; $('takeBtn').hidden=selected.status==='new'||selected.operator===currentOperator||selected.status==='complete'; $('finishBtn').hidden=selected.operator!==currentOperator; $('operatorCommentBtn').hidden=!hasDispatchedGbr(selected.number);
  $('loopsBody').innerHTML=getAlarmLoops(selected).map(loop=>`<tr><td><span class="state-alarm">●</span> ${loop.number}</td><td>${loop.name}</td><td>${loop.description}</td><td class="state-alarm">ТРЕВОГА</td><td>${loop.time}</td></tr>`).join('');
  $('photosObjectName').textContent=selected.name; $('mapObjectName').textContent=selected.name; $('mapCoords').textContent=selected.coords.replace(',',', '); $('mapAddress').textContent=selected.address; $('mapLabel').textContent=`Объект ${selected.number}`; $('externalMapLink').href=mapUrl(selected);
  renderGbr();
  renderContacts();
  renderWorkflow();
  renderHistory();
  applyAlarmActionAvailability();
}
function renderWorkflow(){
  const type=isKts(selected)?'КТС':/пожар|пс/i.test(`${selected.event} ${selected.services}`)?'ПС':'ОС';
  const steps=type==='КТС'?['Принять тревогу','Немедленно направить ГБР','Получить результат осмотра','Добавить комментарий','Завершить тревогу']:type==='ПС'?['Принять тревогу','Позвонить клиенту','При необходимости направить ГБР','Зафиксировать результат','Завершить тревогу']:['Принять тревогу','Проверить: датчик сработал однократно или многократно','При многократном срабатывании направить ГБР','Получить осмотр ГБР и добавить комментарий','Позвонить клиенту','Завершить тревогу'];
  $('workflowList').innerHTML=steps.map(step=>`<li>${step}</li>`).join('');
}
function renderGbr() {
  const objectGbrUnits=getGbrUnits(selected);
  if(!selected.dispatchedGbr)selected.dispatchedGbr=selected.status==='gbr'?[selected.statusLabel.split(' ')[0]]:[];
  $('gbrList').innerHTML=objectGbrUnits.map((unit,index)=>{const dispatched=selected.dispatchedGbr.includes(unit.id),inactive=['ДТП','Отсутствует','Неактивна'].includes(unit.state),progress=unit.dispatchProgress||'sent',progressLabel=progress==='arrived'?'Прибыл на объект':progress==='accepted'?'Принял тревогу':'Направлена',progressInfo=progress==='arrived'?`Прибыл: ${unit.arrivedAt}`:progress==='accepted'?`Принял: ${unit.acceptedAt} • ожидается прибытие`:'Ожидается подтверждение экипажа',blocked=selected.status==='new';return `<article class="gbr-unit ${index===0?'primary':''} ${inactive?'inactive':''}" aria-disabled="${inactive}"><div class="gbr-unit-head"><div><span class="gbr-role">${unit.role}</span><b class="gbr-name">▰ ${unit.id}</b></div><span class="crew-state ${inactive?'inactive':dispatched||unit.state!=='Свободен'?'busy':'free'} ${dispatched?progress:''}">${dispatched?progressLabel:unit.state}</span></div><div class="gbr-meta"><span>${unit.crew}</span><strong>${unit.distance}</strong><span>${unit.eta==='—'?'Недоступна':`≈ ${unit.eta}`}</span></div>${dispatched?`<div class="gbr-progress ${progress}"><span class="gbr-progress-dot">●</span>${progressInfo}</div>`:''}<div class="gbr-actions"><button class="${dispatched?'cancel-gbr':'dispatch-gbr'}" data-unit="${unit.id}" ${!dispatched&&(blocked||unit.state!=='Свободен'||inactive)?'disabled':''} title="${inactive?`ГБР недоступна: ${unit.state}`:blocked?'Сначала примите тревогу в работу':''}">${dispatched?'Отменить ГБР':'Отправить'}</button>${unit.phone?`<a class="icon-button phone" data-call-gbr="${unit.id}" href="tel:${unit.phone}" aria-label="Позвонить ${unit.id}">☎</a>`:'<span class="icon-button phone disabled" aria-hidden="true">☎</span>'}</div></article>`;}).join('');
  document.querySelectorAll('.dispatch-gbr').forEach(button=>button.addEventListener('click',()=>dispatchGbr(button.dataset.unit)));
  document.querySelectorAll('.cancel-gbr').forEach(button=>button.addEventListener('click',()=>cancelGbr(button.dataset.unit)));
}
function getGbrUnits(alarm){if(alarm.gbrUnits)return alarm.gbrUnits;const base=Number(alarm.number)%70+10;const initial=alarm.status==='gbr'?(alarm.statusLabel.match(/ГБР-\d+/)||[])[0]:null;alarm.gbrUnits=gbrUnits.map((unit,index)=>({...unit,id:index===0&&initial?initial:`ГБР-${base+index}`}));return alarm.gbrUnits;}
function addHistoryForAlarm(alarm,event,details='',operator=currentOperator){const now=new Date();history.unshift({alarmNumber:alarm.number,tone:'red',date:now.toISOString().slice(0,10),time:now.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'}),event,operator,details});if(selected?.number===alarm.number)renderHistory();}
function clearGbrProgressTimers(unit){if(unit.acceptTimer)clearTimeout(unit.acceptTimer);if(unit.arrivalTimer)clearTimeout(unit.arrivalTimer);unit.acceptTimer=null;unit.arrivalTimer=null;}
function scheduleGbrProgress(alarm,unit){
  clearGbrProgressTimers(unit);unit.dispatchProgress='sent';unit.acceptedAt='';unit.arrivedAt='';
  unit.acceptTimer=setTimeout(()=>{if(!alarms.includes(alarm)||!alarm.dispatchedGbr?.includes(unit.id))return;unit.dispatchProgress='accepted';unit.state='Принял тревогу';unit.acceptedAt=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});addHistoryForAlarm(alarm,'ГБР приняла тревогу',`${unit.id} • экипаж ${unit.crew}`,unit.id);if(selected?.number===alarm.number){renderGbr();toast(`${unit.id}: экипаж принял тревогу`);}unit.arrivalTimer=setTimeout(()=>{if(!alarms.includes(alarm)||!alarm.dispatchedGbr?.includes(unit.id))return;unit.dispatchProgress='arrived';unit.state='Прибыл на объект';unit.arrivedAt=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});addHistoryForAlarm(alarm,'ГБР прибыла на объект',`${unit.id} • экипаж ${unit.crew}`,unit.id);if(selected?.number===alarm.number){renderGbr();toast(`${unit.id}: экипаж прибыл на объект`);}},10*60*1000);},10000);
}
function dispatchGbr(unitId) {
  if(!requireWorkingShift())return;
  if(!selected.dispatchedGbr)selected.dispatchedGbr=[];if(!selected.dispatchedGbr.includes(unitId))selected.dispatchedGbr.push(unitId);
  selected.status='gbr'; selected.statusLabel=selected.dispatchedGbr.length>1?`${selected.dispatchedGbr.join(', ')} НАПРАВЛЕНЫ`:`${unitId} НАПРАВЛЕНА`; selected.operator=currentOperator;
  const alarm=selected,unit=getGbrUnits(alarm).find(item=>item.id===unitId);unit.state='Направлена';scheduleGbrProgress(alarm,unit);addHistory('ГБР направлена',`${unitId} • экипаж ${unit.crew} • ${unit.distance} • прибытие ${unit.eta}`);renderRows();renderDetail();toast(`${unitId} направлена на объект`);
}
function cancelGbr(unitId){
  if(!requireWorkingShift())return;
  selected.dispatchedGbr=(selected.dispatchedGbr||[]).filter(id=>id!==unitId);const unit=getGbrUnits(selected).find(item=>item.id===unitId);clearGbrProgressTimers(unit);unit.dispatchProgress='';unit.acceptedAt='';unit.arrivedAt='';unit.state='Свободен';addHistory('Выезд ГБР отменён',`${unitId} • экипаж ${unit.crew}`);
  if(selected.dispatchedGbr.length){selected.status='gbr';selected.statusLabel=selected.dispatchedGbr.length>1?`${selected.dispatchedGbr.join(', ')} НАПРАВЛЕНЫ`:`${selected.dispatchedGbr[0]} НАПРАВЛЕНА`;}else{selected.status='mine';selected.statusLabel='В РАБОТЕ';}
  renderRows();renderDetail();toast(`${unitId}: выезд отменён`);
}
const contactSurnames=['Иванов','Петров','Смирнов','Ковалёв','Соколов','Волков','Морозов','Орлов','Лебедев','Фёдоров','Попов','Новиков','Кузнецов','Васильев','Зайцев','Павлов','Семёнов','Голубев','Виноградов','Беляев'];
const contactNames=['Александр','Михаил','Андрей','Сергей','Дмитрий','Алексей','Игорь','Максим','Роман','Виктор','Ольга','Марина'];
const contactRoles=['Администратор','Технический специалист','Директор','Заместитель директора'];
let activeCallCenterContacts=[];
function getResponsibleContacts(alarm){
  if(alarm.responsibleContacts)return alarm.responsibleContacts;
  const seed=Number(alarm.number)||1;
  const objectIndex=Math.max(0,alarms.indexOf(alarm));
  alarm.responsibleContacts=contactRoles.map((role,index)=>{const personIndex=objectIndex*contactRoles.length+index,surname=contactSurnames[personIndex%contactSurnames.length],name=contactNames[Math.floor(personIndex/contactSurnames.length)%contactNames.length],middleInitial=String.fromCharCode(1040+(seed+index*9)%32),digits=String((seed*7919+index*13729)%10000000).padStart(7,'0'),area=900+(seed+index*13)%90,phone=`+7${area}${digits}`,formatted=`+7 (${area}) ${digits.slice(0,3)}-${digits.slice(3,5)}-${digits.slice(5)}`;return [`${surname} ${name} ${middleInitial}.`,role,phone,formatted,personIndex%8];});
  return alarm.responsibleContacts;
}
function renderContacts(){const contacts=getResponsibleContacts(selected);$('contactsList').innerHTML=contacts.slice(0,2).map(c=>`<div class="contact"><span class="responsible-avatar avatar-color-${c[4]}" aria-hidden="true">${c[0].split(' ').map(s=>s[0]).join('').slice(0,2)}</span><div><b>${c[0]}</b><span>${c[1]}</span><strong>${c[3]}</strong></div><a class="icon-button phone" data-call-name="${c[0]}" href="tel:${c[2]}" aria-label="Позвонить ${c[0]}">☎</a></div>`).join('');}
function historyTimestamp(item){return `${item.date||'0000-00-00'}T${item.time}`;}
function sortHistory(items,direction=historySortDirection){return [...items].sort((a,b)=>historyTimestamp(a).localeCompare(historyTimestamp(b))*(direction==='asc'?1:-1));}
function renderHistory(){const items=sortHistory(history.filter(h=>h.alarmNumber===selected.number));$('historyTimeSort').textContent=`Время ${historySortDirection==='asc'?'↑':'↓'}`;$('historyTimeSort').setAttribute('aria-sort',historySortDirection==='asc'?'ascending':'descending');$('historyBody').innerHTML=items.map(h=>`<tr><td class="${h.tone==='red'?'state-alarm':''}">●</td><td>${h.time}</td><td>${h.event}</td><td>${h.operator}</td><td>${h.details||'—'}</td></tr>`).join('');}
function addHistory(event,details=''){const now=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'});history.unshift({alarmNumber:selected.number,tone:'red',date:new Date().toISOString().slice(0,10),time:now,event,operator:currentOperator,details});renderHistory();}
let toastTimer; function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
  }
  toast(successMessage);
}
function selectedObjectText() {
  return [`Объект: ${selected.name}`,`Адрес: ${selected.address}`,`Пультовый номер: ${selected.number}`,`Пульт: ${selected.panel}`,`Раздел: ${selected.section}`,`Категория: ${selected.category||([14933,12844,9775].includes(Number(selected.number))?7:2)}`,`Событие: ${selected.event}`,`Статус: ${selected.statusLabel}`,`Оператор: ${selected.operator}`,`Примечание: ${selected.note}`,`Услуги: ${selected.services}`,`Координаты: ${selected.coords}`].join('\n');
}
function getAlarmLoops(alarm){
  if(alarm.loops)return alarm.loops;
  const primary={number:1,name:'Шлейф 1',description:alarm.event,time:`${alarm.time}:05`,alarm:true};
  if(alarm.number==='14919')return [primary,{number:4,name:'Шлейф 4',description:'Датчик открытия двери',time:`${alarm.time}:17`,alarm:true}];
  return [primary];
}
function getAllLoops(alarm){return [...getAlarmLoops(alarm),{number:2,name:'Шлейф 2',description:'Датчик открытия двери',time:'—',alarm:false},{number:3,name:'Шлейф 3',description:'Тревожная кнопка',time:'—',alarm:false}];}
function hasDispatchedGbr(alarmNumber){return history.some(item=>item.alarmNumber===alarmNumber&&item.event==='ГБР направлена')||selected.status==='gbr';}
function canHandleAlarms(){return shiftMode==='work';}
function shiftLockText(){if(shiftMode==='break')return 'Во время перерыва обработка тревог недоступна. Завершите перерыв, чтобы продолжить.';if(shiftMode==='lunch')return 'Во время обеда обработка тревог недоступна. Завершите обед, чтобы продолжить.';return shiftFinished?'Смена завершена. Начните новую смену, чтобы отрабатывать тревоги.':'Чтобы отрабатывать тревоги, нажмите «Начать смену».';}
function requireWorkingShift(){if(canHandleAlarms())return true;toast(shiftLockText());return false;}
function applyAlarmActionAvailability(){
  const locked=!canHandleAlarms(),message=shiftLockText(),lockMessage=$('shiftLockMessage');
  lockMessage.hidden=!locked;lockMessage.textContent=message;
  document.body.classList.toggle('alarm-actions-locked',locked);
  document.querySelectorAll('.take-alarm-row,#acceptBtn,#takeBtn,#finishBtn,#operatorCommentBtn,.dispatch-gbr,.cancel-gbr,#openCallCenter,#startCallCenter').forEach(control=>{control.disabled=locked;control.setAttribute('aria-disabled',String(locked));if(locked)control.title=message;else if(control.title===message||control.dataset.shiftLockedTitle==='true')control.removeAttribute('title');control.dataset.shiftLockedTitle=String(locked);});
  document.querySelectorAll('a.phone').forEach(link=>{link.classList.toggle('shift-disabled',locked);link.setAttribute('aria-disabled',String(locked));link.tabIndex=locked?-1:0;if(locked)link.title=message;else if(link.dataset.shiftLockedTitle==='true')link.removeAttribute('title');link.dataset.shiftLockedTitle=String(locked);});
}
function setShiftMode(mode){
  const previous=shiftMode;
  shiftMode=mode; const active=mode!=='off';
  if(mode==='work'&&!shiftStartedAt){shiftStartedAt=new Date();shiftTotalSec=0;shiftWorkSec=0;shiftPauseSec=0;shiftBreakSec=0;shiftLunchSec=0;shiftModeSec=0;shiftFinished=false;lastMouseActivityAt=Date.now();}
  if(mode!==previous&&mode!=='off')shiftModeSec=0;
  $('startShiftBtn').hidden=active; $('endShiftBtn').hidden=!active; $('breakBtn').disabled=!active; $('lunchBtn').disabled=!active;
  $('breakBtn').classList.toggle('active',mode==='break'); $('lunchBtn').classList.toggle('active',mode==='lunch');
  const labels={off:shiftFinished?'Смена завершена':'Смена не начата',work:'На смене',break:'Перерыв',lunch:'Обед'};
  const userRole=document.querySelector('.current-user small');if(userRole)userRole.textContent=active?labels[mode]:'Оператор'; renderShiftTimer(); renderOperatorList(); renderRows(); if(selected)renderDetail(); applyAlarmActionAvailability(); toast(labels[mode]);
}
function renderShiftTimer(){
  if(shiftFinished){$('shiftStatus').textContent=`Смена завершена • Работа ${formatShift(shiftWorkSec)} • Перерывы и обед ${formatShift(shiftPauseSec)} • Всего ${formatShift(shiftTotalSec)}`;return;}
  if(shiftMode==='off'){$('shiftStatus').textContent='Смена не начата';return;}
  if(shiftMode==='work'){$('shiftStatus').textContent=`Работа ${formatShift(shiftWorkSec)} • Смена ${formatShift(shiftTotalSec)}`;return;}
  const label=shiftMode==='break'?'Перерыв':'Обед';
  $('shiftStatus').textContent=`${label} ${formatShift(shiftModeSec)} • Работа ${formatShift(shiftWorkSec)} • Смена ${formatShift(shiftTotalSec)}`;
}
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filter=btn.dataset.filter;const completed=filter==='complete';document.querySelector('.detail-pane').classList.toggle('completed-view',completed);$('completedReportPane').hidden=!completed;if(completed)$('completedReportPane').innerHTML='<div class="completed-empty"><b>Выберите завершённую тревогу</b><span>Справа откроется информация и хронология отработки.</span></div>';renderRows();}));
$('alarmSearch').addEventListener('input',renderRows);
$('sortStateBtn').addEventListener('click',()=>{stateSortDirection=stateSortDirection==='asc'?'desc':'asc';const button=$('sortStateBtn');button.classList.add('active');button.setAttribute('aria-pressed','true');button.querySelector('span').textContent=stateSortDirection==='asc'?'↑':'↓';button.title=stateSortDirection==='asc'?'Состояние: А → Я. Нажмите для Я → А':'Состояние: Я → А. Нажмите для А → Я';renderRows();});
$('operatorsTrigger').addEventListener('click',()=>{const open=$('operatorsMenu').hidden;$('operatorsMenu').hidden=!open;$('operatorsTrigger').setAttribute('aria-expanded',String(open));});
document.addEventListener('click',e=>{if($('operatorsMenu').hidden||$('operatorsMenu').contains(e.target)||$('operatorsTrigger').contains(e.target))return;$('operatorsMenu').hidden=true;$('operatorsTrigger').setAttribute('aria-expanded','false');});
$('operatorSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#operatorList li').forEach(li=>li.hidden=!li.dataset.name.includes(q));});
function setDrawer(open){$('mainMenu').hidden=!open;$('drawerBackdrop').hidden=!open;$('menuTrigger').setAttribute('aria-expanded',String(open));}
$('menuTrigger').addEventListener('click',()=>setDrawer($('mainMenu').hidden)); $('menuClose').addEventListener('click',()=>setDrawer(false)); $('drawerBackdrop').addEventListener('click',()=>setDrawer(false));
$('themeToggle').addEventListener('click',()=>{const theme=document.body.classList.contains('dark-theme')?'light':'dark';applyTheme(theme);try{localStorage.setItem('neva-theme',theme);}catch(error){}toast(theme==='dark'?'Тёмная тема включена':'Светлая тема включена');});
$('settingsMenuBtn').addEventListener('click',()=>{setDrawer(false);applyCustomBackground(savedBackground);$('settingsDialog').showModal();});
function openFaq(){setDrawer(false);$('faqSearch').value='';document.querySelectorAll('#faqContent .faq-section').forEach(section=>{section.hidden=false;});$('faqEmpty').hidden=true;$('faqDialog').showModal();setTimeout(()=>$('faqSearch').focus(),0);}
$('faqMenuBtn').addEventListener('click',openFaq);
$('helpBtn').addEventListener('click',openFaq);
$('adminDbBtn').addEventListener('click',()=>{window.location.href='admin.html?v=admin-db-8';});
document.querySelectorAll('[data-faq-target]').forEach(button=>button.addEventListener('click',()=>{const target=$(button.dataset.faqTarget);target.hidden=false;target.scrollIntoView({behavior:'smooth',block:'start'});}));
$('faqSearch').addEventListener('input',()=>{const query=$('faqSearch').value.trim().toLowerCase();let visible=0;document.querySelectorAll('#faqContent .faq-section').forEach(section=>{const match=!query||section.textContent.toLowerCase().includes(query);section.hidden=!match;if(match)visible+=1;});$('faqEmpty').hidden=visible>0;});
$('backgroundFile').addEventListener('change',event=>{const file=event.target.files[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Выберите изображение');return;}if(file.size>12*1024*1024){toast('Файл должен быть меньше 12 МБ');event.target.value='';return;}const reader=new FileReader();reader.onload=()=>{const image=new Image();image.onload=()=>{const max=1920,scale=Math.min(1,max/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);const dataUrl=canvas.toDataURL('image/jpeg',.82);try{localStorage.setItem('neva-background',dataUrl);savedBackground=dataUrl;applyCustomBackground(dataUrl);toast('Фон добавлен');}catch(error){toast('Изображение слишком большое для сохранения');}};image.src=reader.result;};reader.readAsDataURL(file);event.target.value='';});
$('removeBackgroundBtn').addEventListener('click',()=>{savedBackground='';try{localStorage.removeItem('neva-background');}catch(error){}applyCustomBackground('');toast('Фон удалён');});
$('windowTransparency').addEventListener('input',event=>{savedWindowTransparency=Number(event.target.value);applyWindowTransparency(savedWindowTransparency);try{localStorage.setItem('neva-window-transparency',String(savedWindowTransparency));}catch(error){}});
$('interfaceFontSize').addEventListener('input',event=>{savedInterfaceFontSize=Number(event.target.value);applyInterfaceFontSize(savedInterfaceFontSize);try{localStorage.setItem('neva-interface-font-size',String(savedInterfaceFontSize));}catch(error){}});
document.querySelectorAll('.menu-drawer nav button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.menu-drawer nav button').forEach(item=>item.classList.remove('active'));button.classList.add('active');}));
function acceptAlarm(alarm){if(!requireWorkingShift()||!alarm||alarm.status!=='new')return;selected=alarm;selected.status='mine';selected.statusLabel='В РАБОТЕ';selected.operator=currentOperator;addHistory('Тревога принята в работу','Оператор назначен ответственным');renderRows();renderDetail();toast('Тревога принята в работу');}
$('acceptBtn').addEventListener('click',()=>acceptAlarm(selected));
$('takeBtn').addEventListener('click',()=>{if(!requireWorkingShift())return;$('takeObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;$('takeOperatorLabel').textContent=`Текущий оператор: ${selected.operator}`;$('takeComment').value='';$('takeAlarmDialog').showModal();});
$('cancelTakeBtn').addEventListener('click',()=>$('takeAlarmDialog').close());
$('confirmTakeBtn').addEventListener('click',()=>{if(!requireWorkingShift())return;const comment=$('takeComment').value.trim();if(!comment){$('takeComment').focus();toast('Добавьте комментарий оператора');return;}const previous=selected.operator;const wasPinned=pinnedAlarmNumbers.delete(selected.number);if(wasPinned)savePinnedAlarms();selected.status='mine';selected.statusLabel='В РАБОТЕ';selected.operator=currentOperator;selected.transferComment=comment;addHistory('Тревога передана другому оператору',`От ${previous} к ${currentOperator} • Снята с закрепления у предыдущего оператора • Комментарий: ${comment}`);$('takeAlarmDialog').close();renderRows();renderDetail();renderOperatorList();toast('Тревога передана вам и снята с закрепления у предыдущего оператора');});
function clearFinishChoices(){document.querySelectorAll('input[name="finishAction"],input[name="alarmResult"],input[name="dispatchType"]').forEach(input=>{input.checked=false;});}
$('finishBtn').addEventListener('click',()=>{if(!requireWorkingShift())return;clearFinishChoices();$('finishObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;$('finishNote').value='';$('finishAlarmKind').value='';$('finishDispatchReason').value='';$('finishDispatchReason').disabled=false;document.querySelectorAll('input[name="dispatchType"]').forEach(input=>{input.disabled=false;});$('createServiceRequest').checked=false;$('serviceRequestFields').hidden=true;$('serviceRequestDescription').value='';$('serviceRequestPriority').value='Низкий';$('finishSystemType').value=isKts(selected)?'КТС':/пожар|пс/i.test(`${selected.event} ${selected.services}`)?'ПС':'ОС';$('finishDialog').showModal();});
$('cancelFinishBtn').addEventListener('click',()=>$('finishDialog').close());
$('createServiceRequest').addEventListener('change',e=>{$('serviceRequestFields').hidden=!e.target.checked;if(e.target.checked)$('serviceRequestDescription').focus();});
$('confirmFinishBtn').addEventListener('click',()=>{
  if(!requireWorkingShift())return;
  const note=$('finishNote').value.trim()||'Комментарий не добавлен';
  const actionChoice=document.querySelector('input[name="finishAction"]:checked'),resultChoice=document.querySelector('input[name="alarmResult"]:checked'),dispatchChoice=document.querySelector('input[name="dispatchType"]:checked');
  if(!actionChoice){toast('Выберите действие: завершить или отменить');return;}
  if(!resultChoice){toast('Выберите результат тревоги');return;}
  const action=actionChoice.value,result=resultChoice.value,dispatchType=dispatchChoice?.value||'Не выбрана',alarmKind=$('finishAlarmKind').value||selected.event,dispatchReason=$('finishDispatchReason').value||'Не указана',createRequest=$('createServiceRequest').checked,requestDescription=$('serviceRequestDescription').value.trim(),requestPriority=$('serviceRequestPriority').value;
  if(createRequest&&!requestDescription){$('serviceRequestDescription').focus();toast('Добавьте описание заявки');return;}
  const completedNumber=selected.number;
  const requestDetails=createRequest?` • Заявка ТО: ${requestDescription} • Приоритет: ${requestPriority}`:'';
  addHistory(action==='Завершить'?'Тревога завершена':'Тревога отменена',`${result} • ${alarmKind} • ${dispatchType} • ${dispatchReason} • Комментарий: ${note}${requestDetails}`);
  if(createRequest)addHistory('Создана заявка ТО',`${requestDescription} • Приоритет: ${requestPriority}`);
  const completedHistory=history.filter(item=>item.alarmNumber===completedNumber).map(item=>({time:item.time,event:item.event,operator:item.operator,details:item.details}));
  const gbrEntry=completedHistory.find(item=>item.event==='ГБР направлена');
  completedReports.unshift({number:selected.number,name:selected.name,address:selected.address,event:selected.event,operator:currentOperator,completedAt:new Date().toLocaleString('ru-RU'),result:`${action} • ${result} • ${alarmKind} • ${dispatchType}. ${note}${createRequest?` Заявка ТО: ${requestDescription} (${requestPriority}).`:''}`,operatorComment:selected.operatorComment||selected.transferComment||'Комментарий не добавлен',panel:selected.panel,section:selected.section,category:selected.category||2,administrator:selected.administrator||'А 01',manager:selected.manager||'Соколова Марина Викторовна',gbr:gbrEntry?gbrEntry.details:'Не направлялась',chronology:sortHistory(completedHistory,'asc')});
  const todayStat=operatorStats.find(item=>item.date===localIsoDate()&&item.name===currentOperator);if(todayStat)todayStat.alarms+=1;
  const index=alarms.findIndex(a=>a.number===completedNumber);
  if(index!==-1)alarms.splice(index,1);
  $('finishDialog').close();
  selected=sortedAlarms(alarms)[0];
  renderRows();
  if(selected)renderDetail();
  toast('Тревога завершена и удалена из активного списка');
});
let pendingShiftAction=null;
function requestShiftAction(title,text,action){$('shiftConfirmTitle').textContent=title;$('shiftConfirmText').textContent=text;pendingShiftAction=action;$('shiftConfirmDialog').showModal();}
$('cancelShiftAction').addEventListener('click',()=>{pendingShiftAction=null;$('shiftConfirmDialog').close();});
$('confirmShiftAction').addEventListener('click',()=>{const action=pendingShiftAction;pendingShiftAction=null;$('shiftConfirmDialog').close();if(action)action();});
$('shiftConfirmDialog').addEventListener('close',()=>{pendingShiftAction=null;});
$('startShiftBtn').addEventListener('click',()=>requestShiftAction('Начать смену','Вы готовы начать смену?',()=>{autoIdleBreak=false;setShiftMode('work');})); $('endShiftBtn').addEventListener('click',()=>requestShiftAction('Завершить смену','Вы готовы завершить смену?',()=>{autoIdleBreak=false;shiftFinished=true;shiftStartedAt=null;setShiftMode('off');})); $('breakBtn').addEventListener('click',()=>{const returning=shiftMode==='break';requestShiftAction(returning?'Завершить перерыв':'Начать перерыв',returning?'Вы готовы завершить перерыв и вернуться к работе?':'Вы готовы перейти на перерыв?',()=>{autoIdleBreak=false;lastMouseActivityAt=Date.now();setShiftMode(returning?'work':'break');});}); $('lunchBtn').addEventListener('click',()=>{const returning=shiftMode==='lunch';requestShiftAction(returning?'Завершить обед':'Начать обед',returning?'Вы готовы завершить обед и вернуться к работе?':'Вы готовы перейти на обед?',()=>{autoIdleBreak=false;lastMouseActivityAt=Date.now();setShiftMode(returning?'work':'lunch');});});
document.addEventListener('mousemove',()=>{
  lastMouseActivityAt=Date.now();
  if(autoIdleBreak&&shiftMode==='break'){autoIdleBreak=false;setShiftMode('work');toast('Активность возобновлена — режим «Работа»');}
},{passive:true});
$('openPhotosBtn').addEventListener('click',()=>$('photosDialog').showModal());
const mapButton=$('mapButton');
const mapPanel=$('mapPanel');
function setMapPanel(open){
  mapPanel.hidden=!open;
  mapButton.setAttribute('aria-expanded',String(open));
  mapButton.setAttribute('aria-label',open?'Закрыть мини-карту объекта':'Показать объект на мини-карте');
  mapButton.title=open?'Закрыть карту':'Показать карту';
  mapButton.classList.toggle('active',open);
}
mapButton.addEventListener('click',()=>setMapPanel(mapPanel.hidden));
$('copyCoordsBtn').addEventListener('click',()=>copyText(selected.coords.replace(',',', '),'Координаты скопированы'));
$('mapClose').addEventListener('click',()=>setMapPanel(false));
$('copyObjectBtn').addEventListener('click',()=>copyText(selectedObjectText(),'Информация об объекте скопирована'));
$('historyTimeSort').addEventListener('click',()=>{historySortDirection=historySortDirection==='asc'?'desc':'asc';renderHistory();});
$('operatorCommentBtn').addEventListener('click',()=>{if(!requireWorkingShift())return;$('commentObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;$('savedCommentText').textContent=selected.operatorComment||'Комментарий ещё не добавлен';const hasComment=Boolean(selected.operatorComment);$('commentView').hidden=!hasComment;$('commentEditor').hidden=hasComment;$('saveCommentBtn').hidden=hasComment;$('cancelEditCommentBtn').hidden=true;$('operatorCommentText').value=selected.operatorComment||'';$('operatorCommentDialog').showModal();});
$('cancelCommentBtn').addEventListener('click',()=>$('operatorCommentDialog').close());
$('editCommentBtn').addEventListener('click',()=>{$('commentView').hidden=true;$('commentEditor').hidden=false;$('saveCommentBtn').hidden=false;$('cancelEditCommentBtn').hidden=false;$('operatorCommentText').focus();});
$('cancelEditCommentBtn').addEventListener('click',()=>{$('commentView').hidden=false;$('commentEditor').hidden=true;$('saveCommentBtn').hidden=true;$('cancelEditCommentBtn').hidden=true;$('operatorCommentText').value=selected.operatorComment||'';});
$('saveCommentBtn').addEventListener('click',()=>{if(!requireWorkingShift())return;const text=$('operatorCommentText').value.trim();if(!text){$('operatorCommentText').focus();toast('Введите комментарий по осмотру');return;}const edited=Boolean(selected.operatorComment);selected.operatorComment=text;addHistory(edited?'Комментарий оператора изменён':'Комментарий оператора добавлен',text);$('savedCommentText').textContent=text;$('commentView').hidden=false;$('commentEditor').hidden=true;$('saveCommentBtn').hidden=true;$('cancelEditCommentBtn').hidden=true;toast(edited?'Комментарий обновлён':'Комментарий сохранён');});
function renderEventsDialog() {
  const date=$('eventsDate').value;
  const from=$('eventsTimeFrom').value;
  const to=$('eventsTimeTo').value;
  const filtered=sortHistory(history.filter(item=>item.alarmNumber===selected.number&&(!date||item.date===date)&&(!from||item.time>=`${from}:00`)&&(!to||item.time<=`${to}:59`)),'asc');
  const eventPresentation=item=>{const text=`${item.event} ${item.details||''}`.toLowerCase();if(/взят под охрану|постанов/.test(text))return{type:'Постановка',className:'event-row-arming'};if(/снят с охраны|снятие/.test(text))return{type:'Снятие',className:'event-row-disarming'};if(/норма тревоги|восстановление тревоги|тревога восстановлена/.test(text))return{type:'Норма тревоги',className:'event-row-restore'};if(/тревог|сработал|вторжен|пожар/.test(text))return{type:'Тревога',className:'event-row-alarm'};return{type:'Событие',className:''};};
  $('eventsDialogBody').innerHTML=filtered.length?`<table class="events-full-table"><thead><tr><th>Дата</th><th>Время</th><th>Тип события</th><th>Описание события</th><th>Источник</th><th>Детали</th></tr></thead><tbody>${filtered.map(h=>{const presentation=eventPresentation(h);return`<tr class="${presentation.className}"><td>${h.date.split('-').reverse().join('.')}</td><td><b>${h.time}</b></td><td class="event-type">${presentation.type}</td><td>${h.event}</td><td>${h.operator}</td><td>${h.details||'—'}</td></tr>`;}).join('')}</tbody></table>`:'<div class="events-empty">За выбранный период событий нет</div>';
}
function openEventsDialog(){
  $('eventsObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;
  renderEventsDialog();
  $('eventsDialog').showModal();
}
$('allEventsBtn').addEventListener('click',openEventsDialog);
$('objectEventsBtn').addEventListener('click',openEventsDialog);
$('allContactsBtn').addEventListener('click',()=>{const contacts=getResponsibleContacts(selected);$('contactsObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;$('contactsDialogBody').innerHTML=`<div class="contacts-toolbar"><button type="button" id="openCallCenter"><span class="headset-icon" aria-hidden="true"></span>Колл-центр</button></div><table class="events-full-table contacts-full-table"><thead><tr><th>№</th><th>ФИО</th><th>Роль</th><th>Телефон</th><th>Действия</th></tr></thead><tbody>${contacts.map((c,index)=>`<tr><td>${index+1}</td><td><b>${c[0]}</b></td><td>${c[1]}</td><td>${c[3]}</td><td><div class="contact-modal-actions"><a class="contact-call phone" data-call-name="${c[0]}" href="tel:${c[2]}" aria-label="Позвонить ${c[0]}" title="Позвонить">☎</a><button class="copy-phone" data-phone="${c[3]}" aria-label="Копировать номер ${c[0]}">⧉ Копировать</button></div></td></tr>`).join('')}</tbody></table>`;document.querySelectorAll('.copy-phone').forEach(button=>button.addEventListener('click',()=>copyText(button.dataset.phone,'Номер телефона скопирован')));$('openCallCenter').addEventListener('click',openCallCenter);$('contactsDialog').showModal();});
function openCallCenter(){if(!requireWorkingShift())return;$('contactsDialog').close();activeCallCenterContacts=getResponsibleContacts(selected);$('callCenterObjectLabel').textContent=`Объект ${selected.number} • ${selected.name}`;$('callCenterObject').value=`${selected.number}/1 — ${selected.name}`;$('callCenterTemplate').value='';$('callCenterSelectAll').checked=false;$('callResultsPanel').hidden=true;$('callCenterContacts').innerHTML=activeCallCenterContacts.map((contact,index)=>`<label><input type="checkbox" class="call-recipient" value="${index}"> <span><b>${contact[0]}</b><small>${contact[3]}</small></span></label>`).join('');$('startCallCenter').textContent='Запустить звонок';$('callCenterDialog').showModal();applyAlarmActionAvailability();}
$('callCenterSelectAll').addEventListener('change',e=>document.querySelectorAll('.call-recipient').forEach(input=>input.checked=e.target.checked));
$('cancelCallCenter').addEventListener('click',()=>$('callCenterDialog').close());
$('startCallCenter').addEventListener('click',()=>{if(!requireWorkingShift())return;const recipientIndexes=[...document.querySelectorAll('.call-recipient:checked')].map(input=>Number(input.value));const template=$('callCenterTemplate').value;if(!recipientIndexes.length){toast('Выберите хотя бы одно ответственное лицо');return;}if(!template){toast('Выберите шаблон звонка');return;}const primaryType=callResultTypeForTemplate(template);const results=recipientIndexes.map((index,position)=>{const contact=activeCallCenterContacts[index];return{name:contact[0],phone:contact[3],type:position===0?primaryType:'noAnswer'};}).sort((a,b)=>Number(callResultTypes[b.type].answered)-Number(callResultTypes[a.type].answered));selected.callResults=results;const primary=callResultTypes[results[0].type];$('callResultMainIcon').src=primary.icon;$('callResultMainIcon').alt=primary.label;$('callResultInstruction').innerHTML=`<strong>${primary.label}</strong><span>${primary.instruction}</span>`;$('callResultsList').innerHTML=results.map(result=>{const type=callResultTypes[result.type];return`<article class="call-result-row ${type.answered?'answered':'missed'}"><img src="${type.icon}" alt=""><div><b>${result.name}</b><span>${result.phone}</span><small>${type.label}</small></div></article>`;}).join('');$('callResultsPanel').hidden=false;$('startCallCenter').textContent='Повторить звонок';addHistory('Результат обзвона',`${primary.label} • ${results[0].name} • ${results[0].phone}`);renderRows();toast(`Результат: ${primary.label}`);});
$('applyEventsFilter').addEventListener('click',renderEventsDialog);
$('resetEventsFilter').addEventListener('click',()=>{$('eventsDate').value='';$('eventsTimeFrom').value='';$('eventsTimeTo').value='';renderEventsDialog();});
function renderReports(reports=completedReports){
  $('reportsBody').innerHTML=reports.length?reports.map((report,index)=>`<article class="report-card"><div class="report-summary"><div><b>Объект ${report.number} • ${report.name}</b><span>${report.address}</span></div><div><span>Завершено</span><strong>${report.completedAt}</strong></div><div><span>Оператор</span><strong>${report.operator}</strong></div></div><details><summary>Отработка тревоги и аналитика</summary><div class="report-details"><dl><div><dt>Событие</dt><dd>${report.event}</dd></div><div><dt>Категория</dt><dd>${report.category||2}</dd></div><div><dt>Результат</dt><dd>${report.result}</dd></div><div><dt>ГБР</dt><dd>${report.gbr}</dd></div><div><dt>Комментарий оператора</dt><dd>${report.operatorComment||'Комментарий не добавлен'}</dd></div><div><dt>Пульт</dt><dd>${report.panel||'—'}</dd></div><div><dt>Раздел</dt><dd>${report.section||'—'}</dd></div><div><dt>Администратор</dt><dd>${report.administrator}</dd></div><div><dt>Менеджер</dt><dd>${report.manager}</dd></div><div><dt>Событий в хронологии</dt><dd>${report.chronology.length}</dd></div></dl><div class="report-history-head"><h3>Хронология отработки</h3><button class="copy-report-history" data-report-index="${index}">⧉ Копировать хронологию</button></div><table><thead><tr><th>Время</th><th>Действие</th><th>Оператор</th><th>Детали</th></tr></thead><tbody>${sortHistory(report.chronology,'asc').map(item=>`<tr><td>${item.time}</td><td>${item.event}</td><td>${item.operator}</td><td>${item.details||'—'}</td></tr>`).join('')}</tbody></table></div></details></article>`).join(''):'<div class="events-empty">По заданным условиям отчёты не найдены</div>';
  document.querySelectorAll('.copy-report-history').forEach(button=>button.addEventListener('click',()=>{const report=reports[Number(button.dataset.reportIndex)];const text=[`Объект ${report.number} • ${report.name}`,'Время\tДействие\tОператор\tДетали',...sortHistory(report.chronology,'asc').map(item=>`${item.time}\t${item.event}\t${item.operator}\t${item.details||'—'}`)].join('\n');copyText(text,'Хронология скопирована');}));
}
function reportIsoDate(report){const match=report.completedAt.match(/^(\d{2})\.(\d{2})\.(\d{4})/);return match?`${match[3]}-${match[2]}-${match[1]}`:'';}
function getFilteredReports(){const from=$('reportsDateFrom').value,to=$('reportsDateTo').value,number=$('reportsNumberSearch').value.trim().toLowerCase();return completedReports.filter(report=>{const date=reportIsoDate(report);return(!from||date>=from)&&(!to||date<=to)&&(!number||report.number.toLowerCase().includes(number));});}
function applyReportsFilter(){const reports=getFilteredReports();renderReports(reports);return reports;}
function xmlEscape(value){return String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');}
function exportReportsToExcel(){
  const reports=getFilteredReports();
  if(!reports.length){toast('Нет отчётов для выгрузки');return;}
  const cell=(value,style='Data')=>`<Cell ss:StyleID="${style}"><Data ss:Type="String">${xmlEscape(value)}</Data></Cell>`;
  const row=(cells,style='Data',height='22')=>`<Row ss:Height="${height}">${cells.map(value=>cell(value,style)).join('')}</Row>`;
  const rows=[];
  rows.push(`<Row ss:Height="34"><Cell ss:StyleID="ReportTitle" ss:MergeAcross="3"><Data ss:Type="String">ОТЧЁТЫ ПО ЗАВЕРШЁННЫМ ТРЕВОГАМ</Data></Cell></Row>`);
  rows.push(`<Row ss:Height="22"><Cell ss:StyleID="ReportSubtitle" ss:MergeAcross="3"><Data ss:Type="String">Сформировано ${xmlEscape(new Date().toLocaleString('ru-RU'))}</Data></Cell></Row>`);
  reports.forEach((report,index)=>{
    if(index)rows.push(row(['','','',''],'Spacer','12'));
    rows.push(`<Row ss:Height="30"><Cell ss:StyleID="CardTitle" ss:MergeAcross="3"><Data ss:Type="String">Объект ${xmlEscape(report.number)} • ${xmlEscape(report.name)}</Data></Cell></Row>`);
    const details=[['Адрес',report.address],['Пультовый номер',report.number],['Пульт',report.panel||'—'],['Раздел',report.section||'—'],['Категория',report.category||2],['Событие',report.event],['Завершено',report.completedAt],['Оператор',report.operator],['Результат',report.result],['Комментарий оператора',report.operatorComment||'Комментарий не добавлен'],['ГБР',report.gbr],['Администратор',report.administrator],['Менеджер',report.manager]];
    details.forEach(([label,value])=>rows.push(`<Row ss:AutoFitHeight="1"><Cell ss:StyleID="Label"><Data ss:Type="String">${xmlEscape(label)}</Data></Cell><Cell ss:StyleID="Value" ss:MergeAcross="2"><Data ss:Type="String">${xmlEscape(value)}</Data></Cell></Row>`));
    rows.push(`<Row ss:Height="28"><Cell ss:StyleID="SectionTitle" ss:MergeAcross="3"><Data ss:Type="String">Хронология отработки</Data></Cell></Row>`);
    rows.push(row(['Время','Действие','Оператор','Детали'],'TableHeader','26'));
    sortHistory(report.chronology,'asc').forEach(item=>rows.push(row([item.time,item.event,item.operator,item.details||'—'],'Data','24')));
  });
  const styles=`<Styles><Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Inter" ss:Size="10" ss:Color="#182128"/></Style><Style ss:ID="ReportTitle"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Font ss:FontName="Inter" ss:Size="16" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#103A5A" ss:Pattern="Solid"/></Style><Style ss:ID="ReportSubtitle"><Alignment ss:Vertical="Center"/><Font ss:FontName="Inter" ss:Size="9" ss:Color="#D4E8F8"/><Interior ss:Color="#103A5A" ss:Pattern="Solid"/></Style><Style ss:ID="CardTitle"><Alignment ss:Vertical="Center"/><Font ss:FontName="Inter" ss:Size="12" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#174C6B" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#8FC9F2"/></Borders></Style><Style ss:ID="Label"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Inter" ss:Size="10" ss:Bold="1" ss:Color="#082F49"/><Interior ss:Color="#D4E8F8" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C8D3DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C8D3DA"/></Borders></Style><Style ss:ID="Value"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Inter" ss:Size="10" ss:Color="#182128"/><Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C8D3DA"/></Borders></Style><Style ss:ID="SectionTitle"><Alignment ss:Vertical="Center"/><Font ss:FontName="Inter" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#174C6B" ss:Pattern="Solid"/></Style><Style ss:ID="TableHeader"><Alignment ss:Horizontal="Left" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Inter" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#223039" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#84949F"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#84949F"/></Borders></Style><Style ss:ID="Data"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Inter" ss:Size="10" ss:Color="#182128"/><Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C8D3DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C8D3DA"/></Borders></Style><Style ss:ID="Spacer"><Interior ss:Color="#EEF3F6" ss:Pattern="Solid"/></Style></Styles>`;
  const xml=`<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">${styles}<Worksheet ss:Name="Завершённые тревоги"><Table ss:DefaultRowHeight="22"><Column ss:Width="125"/><Column ss:Width="230"/><Column ss:Width="130"/><Column ss:Width="260"/>${rows.join('')}</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>2</SplitHorizontal><TopRowBottomPane>2</TopRowBottomPane><ActivePane>2</ActivePane><ProtectObjects>False</ProtectObjects><ProtectScenarios>False</ProtectScenarios></WorksheetOptions></Worksheet></Workbook>`;
  const url=URL.createObjectURL(new Blob(['\ufeff',xml],{type:'application/vnd.ms-excel;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download=`Отчёты_по_тревогам_${new Date().toISOString().slice(0,10)}.xls`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Оформленный отчёт Excel сформирован');
}
function openCompletedReport(number){const report=completedReports.find(item=>item.number===number);if(!report)return;const chronology=sortHistory(report.chronology,'asc');$('completedReportPane').innerHTML=`<div class="completed-report-head"><div><h2>Объект ${report.number} • ${report.name}</h2><span>${report.address}</span></div><span class="status complete">ЗАВЕРШЕНА</span></div><dl class="completed-info"><div><dt>Событие</dt><dd>${report.event}</dd></div><div><dt>Завершено</dt><dd>${report.completedAt}</dd></div><div><dt>Оператор</dt><dd>${report.operator}</dd></div><div><dt>Результат</dt><dd>${report.result}</dd></div><div><dt>Комментарий</dt><dd>${report.operatorComment||'—'}</dd></div></dl><div class="report-history-head"><h3>Хронология отработки</h3><button id="copyInlineHistory">⧉ Копировать хронологию</button></div><table class="events-full-table"><thead><tr><th>Время</th><th>Действие</th><th>Оператор</th><th>Детали</th></tr></thead><tbody>${chronology.map(item=>`<tr><td>${item.time}</td><td>${item.event}</td><td>${item.operator}</td><td>${item.details||'—'}</td></tr>`).join('')}</tbody></table>`;$('copyInlineHistory').addEventListener('click',()=>{const text=[`Объект ${report.number} • ${report.name}`,'Время\tДействие\tОператор\tДетали',...chronology.map(item=>`${item.time}\t${item.event}\t${item.operator}\t${item.details||'—'}`)].join('\n');copyText(text,'Хронология скопирована');});}
$('reportsMenuBtn').addEventListener('click',()=>{setDrawer(false);renderReports();$('reportsDialog').showModal();});
$('applyReportsFilter').addEventListener('click',applyReportsFilter);
$('resetReportsFilter').addEventListener('click',()=>{$('reportsDateFrom').value='';$('reportsDateTo').value='';$('reportsNumberSearch').value='';renderReports();});
$('reportsNumberSearch').addEventListener('input',applyReportsFilter);
$('exportReportsExcel').addEventListener('click',exportReportsToExcel);
function renderOperatorStats(){
  const date=$('operatorStatsDate').value;
  const rows=getLiveOperatorStats(date);
  const liveClock=rows.find(item=>item.liveStartedAt);const totalWork=liveClock?rows.reduce((sum,item)=>sum+(item.liveBaseWorkSec??item.workSec),0)+Math.floor((Date.now()-liveClock.liveStartedAt)/1000):rows.reduce((sum,item)=>sum+item.workSec,0), totalBreak=rows.reduce((sum,item)=>sum+item.breakSec,0), totalLunch=rows.reduce((sum,item)=>sum+item.lunchSec,0), totalAlarms=rows.reduce((sum,item)=>sum+item.alarms,0);
  $('operatorStatsBody').innerHTML=rows.length?`<div class="operator-stats-summary"><div><span>Операторов</span><b>${rows.length}</b></div><div title="Обновляется на одну секунду каждую секунду"><span>Суммарное рабочее время</span><b>${formatShift(totalWork)}</b></div><div><span>Перерывы</span><b>${formatShift(totalBreak)}</b></div><div><span>Обед</span><b>${formatShift(totalLunch)}</b></div><div><span>Тревог обработано</span><b>${totalAlarms}</b></div></div><div class="operator-stats-table-wrap"><table class="events-full-table operator-stats-table"><thead><tr><th>Оператор</th><th>Начало смены</th><th>Завершение</th><th>Рабочее время</th><th>Перерыв</th><th>Обед</th><th>Обработано тревог</th></tr></thead><tbody>${rows.map(item=>`<tr><td><b>${item.name}</b></td><td>${item.start}</td><td>${item.end}</td><td><strong>${formatShift(item.workSec)}</strong></td><td>${formatShift(item.breakSec)}</td><td>${formatShift(item.lunchSec)}</td><td><span class="alarm-count-badge">${item.alarms}</span></td></tr>`).join('')}</tbody></table></div>`:'<div class="events-empty">За выбранную дату статистики нет</div>';
}
function localIsoDate(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function ensureTodayOperatorStats(){const today=localIsoDate();if(operatorStats.some(item=>item.date===today))return;const latest=[...new Set(operatorStats.map(item=>item.date))].sort().at(-1);const startedAt=Date.now();operatorStats.filter(item=>item.date===latest).forEach(item=>{const liveMode=item.name==='Петров А.В.'?'lunch':item.name==='Сидорова Е.С.'?'break':'work';operatorStats.push({...item,date:today,end:'Сейчас',workSec:0,breakSec:0,lunchSec:0,alarms:0,liveBaseWorkSec:0,liveStartedAt:startedAt,liveMode});});}
function getLiveOperatorStats(date){
  const today=localIsoDate(),now=new Date(),nowSec=now.getHours()*3600+now.getMinutes()*60+now.getSeconds();
  return operatorStats.filter(item=>item.date===date).map(item=>{if(date!==today)return {...item};const [h,m]=item.start.split(':').map(Number);const elapsed=Math.max(0,nowSec-h*3600-m*60);const liveElapsed=item.liveStartedAt?Math.floor((Date.now()-item.liveStartedAt)/1000):0;const live={...item,end:'Сейчас',workSec:item.liveStartedAt?(item.liveMode==='work'?item.liveBaseWorkSec+liveElapsed:item.liveBaseWorkSec):Math.max(0,elapsed-item.breakSec-item.lunchSec),breakSec:item.liveMode==='break'?liveElapsed:item.breakSec,lunchSec:item.liveMode==='lunch'?liveElapsed:item.lunchSec};if(item.name===currentOperator&&shiftStartedAt){const actualShiftSec=Math.max(0,Math.floor((Date.now()-shiftStartedAt.getTime())/1000));live.start=shiftStartedAt.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});live.end=shiftFinished?new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):'Сейчас';live.workSec=Math.max(0,actualShiftSec-shiftBreakSec-shiftLunchSec);live.breakSec=shiftBreakSec;live.lunchSec=shiftLunchSec;}return live;});
}
$('operatorStatsMenuBtn').addEventListener('click',()=>{setDrawer(false);ensureTodayOperatorStats();$('operatorStatsDate').value=localIsoDate();renderOperatorStats();$('operatorStatsDialog').showModal();});
$('applyOperatorStats').addEventListener('click',renderOperatorStats);
$('todayOperatorStats').addEventListener('click',()=>{$('operatorStatsDate').value=localIsoDate();renderOperatorStats();});
document.addEventListener('click',e=>{const phone=e.target.closest('a.phone');if(!phone)return;if(phone.dataset.callName)addHistory('Звонок ответственному лицу',phone.dataset.callName);if(phone.dataset.callGbr)addHistory('Звонок экипажу ГБР',phone.dataset.callGbr);toast('Открывается звонок');}); document.addEventListener('keydown',e=>{if(e.key==='Escape'){setDrawer(false);$('operatorsMenu').hidden=true;setMapPanel(false);}});

const paneResizer = $('paneResizer');
const workspace = document.querySelector('.workspace');
function setPaneWidth(clientX) {
  const bounds = workspace.getBoundingClientRect();
  const min = bounds.width * 0.25;
  const max = bounds.width * 0.55;
  const width = Math.min(max, Math.max(min, clientX - bounds.left));
  workspace.style.setProperty('--list-width', `${width}px`);
  paneResizer.setAttribute('aria-valuenow', String(Math.round(width / bounds.width * 100)));
}
paneResizer.addEventListener('pointerdown', e => {
  paneResizer.setPointerCapture(e.pointerId);
  paneResizer.classList.add('dragging');
  document.body.classList.add('resizing-panes');
  setPaneWidth(e.clientX);
});
paneResizer.addEventListener('pointermove', e => { if (paneResizer.hasPointerCapture(e.pointerId)) setPaneWidth(e.clientX); });
paneResizer.addEventListener('pointerup', e => {
  paneResizer.releasePointerCapture(e.pointerId);
  paneResizer.classList.remove('dragging');
  document.body.classList.remove('resizing-panes');
});
let mouseResizing = false;
paneResizer.addEventListener('mousedown', e => {
  mouseResizing = true;
  paneResizer.classList.add('dragging');
  document.body.classList.add('resizing-panes');
  setPaneWidth(e.clientX);
});
document.addEventListener('mousemove', e => { if (mouseResizing) setPaneWidth(e.clientX); });
document.addEventListener('mouseup', () => {
  if (!mouseResizing) return;
  mouseResizing = false;
  paneResizer.classList.remove('dragging');
  document.body.classList.remove('resizing-panes');
});
paneResizer.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  const bounds = workspace.getBoundingClientRect();
  const current = document.querySelector('.alarm-pane').getBoundingClientRect().width;
  setPaneWidth(bounds.left + current + (e.key === 'ArrowLeft' ? -24 : 24));
});

setInterval(()=>{
  alarms.forEach(a=>{if(a.status!=='complete')a.elapsedSec+=1;});
  if(shiftMode==='work'&&Date.now()-lastMouseActivityAt>=idleBreakAfterMs){autoIdleBreak=true;setShiftMode('break');toast('Нет активности 3 минуты — включён режим «Перерыв»');}
  if(shiftMode!=='off'){shiftTotalSec+=1;shiftModeSec+=1;if(shiftMode==='work')shiftWorkSec+=1;else{shiftPauseSec+=1;if(shiftMode==='break')shiftBreakSec+=1;if(shiftMode==='lunch')shiftLunchSec+=1;}renderShiftTimer();}
  if($('operatorStatsDialog').open)renderOperatorStats();
  if(!$('operatorsMenu').hidden)renderOperatorList();
  renderRows();if(selected)$('elapsed').textContent=formatElapsed(selected.elapsedSec);$('clock').textContent=new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
},1000);
setInterval(addIncomingAlarm,20000);
$('finishDispatchReason').innerHTML='<option value="">Выберите причину</option>'+dispatchReasons.map(reason=>`<option>${reason}</option>`).join('');ensureTodayOperatorStats();$('operatorStatsDate').value=localIsoDate();renderOperatorList();renderRows();renderDetail();renderContacts();renderHistory();applyAlarmActionAvailability();
