const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu?.addEventListener('click', () => {
  const opened = nav.style.display === 'flex';
  nav.style.display = opened ? '' : 'flex';
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.style.display = ''));
document.querySelector('#year').textContent = new Date().getFullYear();

// Page-based navigation: each level is displayed as its own screen with a back stack.
const pageIds = ['main-portals','teacher-library-dashboard','teacher-library-detail','teacher-workspace-page','stages','subsections','basic-grades','first-secondary-subjects','second-secondary-subjects','first-secondary-teachers','teacher-profile','official-books-panel','interactive-booking-panel','expression-correction-panel','content-detail-page','student-content-admin'];
const pageLabels = {'main-portals':'الرئيسية','teacher-library-dashboard':'مكتبة المعلم','teacher-library-detail':'موارد المعلم','teacher-workspace-page':'مساحة عمل المعلم',stages:'المراحل الدراسية',subsections:'الأقسام الفرعية', 'basic-grades':'الصفوف الدراسية','first-secondary-subjects':'مواد الأول الثانوي','second-secondary-subjects':'مواد الثاني الثانوي','first-secondary-teachers':'قائمة المعلمين','teacher-profile':'مكتبة المعلم','official-books-panel':'الكتب المدرسية','interactive-booking-panel':'حجز حصص تفاعلية','expression-correction-panel':'تصحيح التعبير','content-detail-page':'محتوى القسم','student-content-admin':'إدارة محتوى مكتبة الطالب'};
let pageStack = [];
let currentPage = 'home';
function showLibraryPage(id, push=true) {
  if (!document.getElementById(id)) return;
  if (push && currentPage !== id) pageStack.push(currentPage);
  currentPage = id;
  const landing = id === 'home' || id === 'main-portals';
  const portals = document.querySelector('#main-portals');
  if (portals) portals.hidden = id !== 'main-portals' && id !== 'home';
  document.querySelector('.hero')?.toggleAttribute('hidden', id !== 'stages');
  document.querySelector('#features')?.toggleAttribute('hidden', true);
  document.querySelector('#about')?.toggleAttribute('hidden', true);
  pageIds.forEach(pid => { const el=document.getElementById(pid); if(el) el.hidden = pid !== id; });
  const bar=document.querySelector('#page-navigation');
  bar.hidden = id === 'home' || id === 'main-portals';
  document.querySelector('#page-breadcrumb').textContent = landing ? 'الرئيسية' : (pageLabels[id] || 'المكتبة التفاعلية');
  const sideNav=document.querySelector('#section-side-nav');
  sideNav.hidden = landing;
  sideNav.classList.toggle('teacher-mode', id.startsWith('teacher-'));
  window.scrollTo({top:0,behavior:'smooth'});
}
function goBackOnePage(){
  const previous=pageStack.pop() || 'home';
  showLibraryPage(previous,false);
}
document.querySelector('#page-back')?.addEventListener('click',goBackOnePage);
showLibraryPage('main-portals', false);
document.querySelector('#open-student-library')?.addEventListener('click', () => showLibraryPage('stages'));
document.querySelector('#open-teacher-library')?.addEventListener('click', () => showLibraryPage('teacher-library-dashboard'));

// Primary calls-to-action open the dedicated stages page.
document.querySelectorAll('.head-btn').forEach(link => link.addEventListener('click', event => { event.preventDefault(); showLibraryPage('main-portals'); }));
document.querySelectorAll('.closing .dark-btn').forEach(link => link.addEventListener('click', event => { event.preventDefault(); showLibraryPage('stages'); }));


const stageTitle = document.querySelector('#selected-stage-title');
const subsectionPanel = document.querySelector('#subsections');
const stageHint = document.querySelector('#stage-hint');
document.querySelectorAll('[data-stage]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    const stage = card.dataset.stage;
    stageTitle.innerHTML = `${stage} <span>— الأقسام الفرعية</span>`;
    subsectionPanel.hidden = false;
    document.querySelector('#section-side-nav').hidden = false;
    document.querySelectorAll('.side-nav-item').forEach(item => item.classList.remove('active'));
    document.querySelector('#basic-grades').hidden = true;
    document.querySelector('#first-secondary-subjects').hidden = true;
    document.querySelector('#second-secondary-subjects').hidden = true;
    const expressionPanel = document.querySelector('#expression-correction-panel');
    if (expressionPanel) expressionPanel.hidden = true;
    const bookingPanel = document.querySelector('#interactive-booking-panel');
    if (bookingPanel) bookingPanel.hidden = true;
    document.querySelectorAll('.subsection-card').forEach(item => item.classList.remove('selected'));
    activeBasicSubsection = '';
    stageHint.textContent = `تم اختيار ${stage}. اختر الآن القسم الذي تريد استعراضه.`;
    document.querySelectorAll('.stage').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    showLibraryPage('subsections');
  });
});
let activeBasicSubsection = '';
const basicSubsectionDescriptions = {
  'الدروس التفاعلية': 'اختر الصف لعرض الدروس التفاعلية المتاحة له.',
  'بنوك الأسئلة': 'اختر الصف للوصول إلى بنوك الأسئلة والتدريبات الخاصة به.',
  'الكتب المدرسية': 'اختر الصف لاستعراض الكتب المدرسية والمواد الخاصة به.',
  'أوراق العمل': 'اختر الصف للوصول إلى أوراق العمل والأنشطة التدريبية الخاصة به.'
};
document.querySelectorAll('[data-subsection]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    document.querySelectorAll('.subsection-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    document.querySelectorAll('.side-nav-item').forEach(item => item.classList.toggle('active', item.dataset.sideSection === card.dataset.subsection));
    activeBasicSubsection = card.dataset.subsection;
    const expressionPanel = document.querySelector('#expression-correction-panel');
    const basicGradesPanel = document.querySelector('#basic-grades');
    const firstSubjectsPanel = document.querySelector('#first-secondary-subjects');
    const secondSubjectsPanel = document.querySelector('#second-secondary-subjects');
    if (activeBasicSubsection === 'حجز حصص تفاعلية') {
      if (basicGradesPanel) basicGradesPanel.hidden = true;
      if (firstSubjectsPanel) firstSubjectsPanel.hidden = true;
      if (secondSubjectsPanel) secondSubjectsPanel.hidden = true;
      if (expressionPanel) expressionPanel.hidden = true;
      const bookingPanel = document.querySelector('#interactive-booking-panel');
      if (bookingPanel) {
        bookingPanel.hidden = false;
        showLibraryPage('interactive-booking-panel');
      }
      document.querySelector('#subsection-hint').textContent = 'اختر المعلم وتفضيلات الحصة. الحجز الفعلي سيتاح بعد ربط قاعدة البيانات.';
      return;
    }
    const bookingPanel = document.querySelector('#interactive-booking-panel');
    if (bookingPanel) bookingPanel.hidden = true;
    if (activeBasicSubsection === 'تصحيح التعبير') {
      if (basicGradesPanel) basicGradesPanel.hidden = true;
      if (firstSubjectsPanel) firstSubjectsPanel.hidden = true;
      if (secondSubjectsPanel) secondSubjectsPanel.hidden = true;
      if (expressionPanel) {
        expressionPanel.hidden = false;
        showLibraryPage('expression-correction-panel');
      }
      document.querySelector('#subsection-hint').textContent = 'تصحيح التعبير متاح للغتين العربية والإنجليزية فقط.';
      return;
    }
    if (expressionPanel) expressionPanel.hidden = true;
    const isBasic = document.querySelector('#selected-stage-title').textContent.includes('المرحلة الأساسية');
    const basicGrades = document.querySelector('#basic-grades');
    if (isBasic) {
      basicGrades.hidden = false;
      document.querySelector('#grades-section-kicker').textContent = `المرحلة الأساسية · ${activeBasicSubsection}`;
      document.querySelector('#grades-section-title').innerHTML = `اختر الصف من أجل <span>${activeBasicSubsection}</span>`;
      document.querySelector('#grades-section-description').textContent = basicSubsectionDescriptions[activeBasicSubsection];
      document.querySelector('#grade-hint').textContent = `اختر الصف الذي تريد استعراض ${activeBasicSubsection} الخاصة به.`;
      showLibraryPage('basic-grades');
    } else {
      basicGrades.hidden = true;
      const isFirstSecondary = document.querySelector('#selected-stage-title').textContent.includes('الأول الثانوي');
      const subjectsPanel = document.querySelector('#first-secondary-subjects');
      const isSecondSecondary = document.querySelector('#selected-stage-title').textContent.includes('الثاني الثانوي');
      const secondSubjectsPanel = document.querySelector('#second-secondary-subjects');
      if (isFirstSecondary) {
        subjectsPanel.hidden = false;
        secondSubjectsPanel.hidden = true;
        document.querySelector('#subject-hint').textContent = `اختر المادة ضمن قسم ${activeBasicSubsection}.`;
        showLibraryPage('first-secondary-subjects');
      } else if (isSecondSecondary) {
        subjectsPanel.hidden = true;
        secondSubjectsPanel.hidden = false;
        document.querySelector('#second-subject-hint').textContent = `اختر المادة ضمن قسم ${activeBasicSubsection}.`;
        showLibraryPage('second-secondary-subjects');
      } else {
        subjectsPanel.hidden = true;
        secondSubjectsPanel.hidden = true;
        document.querySelector('#subsection-hint').textContent =
          `اخترت «${activeBasicSubsection}». ستُضاف صفوف هذه المرحلة في الجزء المخصص لها.`;
      }
    }
    document.querySelector('#subsection-hint').textContent = `اخترت «${activeBasicSubsection}».`;
  });
});
document.querySelectorAll('[data-grade]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    document.querySelectorAll('.grade-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    const gradeName = card.querySelector('h3')?.textContent || card.getAttribute('aria-label');
    const category = activeBasicSubsection || 'المحتوى';
    document.querySelector('#grade-hint').textContent =
      `تم اختيار ${gradeName} ضمن قسم ${category}. سيتم إضافة محتوى الصف هنا عند تجهيز ملفاته.`;
    document.querySelector('#content-detail-kicker').textContent = category;
    document.querySelector('#content-detail-title').textContent = gradeName;
    document.querySelector('#content-detail-message').textContent = `هذه صفحة ${gradeName} ضمن ${category}. ستظهر الملفات والدروس الخاصة بهذا الصف هنا عند إضافتها.`;
    showLibraryPage('content-detail-page');
  });
});

const firstSecondaryTeachers = {
  'اللغة العربية': [{name:'الأستاذ أسامة التميمي', image:'assets/teachers/osama-arabic.png'}],
  'اللغة الإنجليزية': [{name:'الدكتور ناصر بطاينة', image:'assets/teachers/nasser-english.png'}, {name:'الأستاذ مهند يعقوب', image:'assets/teachers/mohannad-english.png'}],
  'الرياضيات': [{name:'الأستاذ حبيب الله جرار', image:'assets/teachers/habib-math.png'}, {name:'الأستاذ خالد كبارة', image:'assets/teachers/khaled-math.png'}],
  'التربية الإسلامية': [{name:'الأستاذ محمد بدوان', image:'assets/teachers/mohammad-islamic.png'}],
  'تاريخ الأردن': [{name:'الأستاذ محمد بدوان', image:'assets/teachers/mohammad-jordan-history.png'}]
};
let activeTeacherSubject = '';
let activeTeacherName = '';
let activeTeacherImage = '';
const teacherSections = [
  ['الدروس التفاعلية','▶','دروس تفاعلية وشروحات تعليمية'],
  ['الكتب المدرسية','▤','الكتب والمواد المدرسية المعتمدة'],
  ['بنوك الأسئلة','✎','تدريبات وأسئلة للمراجعة والتقييم'],
  ['أوراق العمل','▤','أوراق وأنشطة تدريبية للتطبيق والمراجعة']
];
function showTeacherProfile(teacher) {
  const name = teacher.name;
  activeTeacherName = name;
  activeTeacherImage = teacher.image;
  document.querySelector('#teacher-profile-name').textContent = name;
  document.querySelector('#teacher-profile-subject').textContent = `${activeTeacherSubject} · الأول الثانوي`;
  document.querySelector('#teacher-avatar').innerHTML = `<img src="${activeTeacherImage}" alt="${name}">`;
  const grid = document.querySelector('#teacher-content-grid');
  const sections = [...teacherSections];
  if (['اللغة العربية','اللغة الإنجليزية'].includes(activeTeacherSubject)) sections.push(['تصحيح التعبير','✍','قسم تصحيح التعبير']);
  grid.innerHTML = sections.map(([title,icon,desc]) => `<button type="button" class="teacher-content-card" data-teacher-section="${title}"><span>${icon}</span><strong>${title}</strong><small>${desc}</small><b>استكشف القسم ←</b></button>`).join('');
  grid.querySelectorAll('[data-teacher-section]').forEach(btn => btn.addEventListener('click', () => {
    const booksPanel = document.querySelector('#official-books-panel');
    if (btn.dataset.teacherSection === 'الكتب المدرسية') {
      document.querySelector('#teacher-profile').hidden = true;
      booksPanel.hidden = false;
      document.querySelector('#official-books-subtitle').textContent = `${activeTeacherSubject} · الأول الثانوي`;
      document.querySelector('#official-book-subject').textContent = activeTeacherSubject;
      document.querySelector('#official-book-title').textContent = `الكتاب الرسمي – ${activeTeacherSubject}`;
      showLibraryPage('official-books-panel');
      return;
    }
    document.querySelector('#content-detail-kicker').textContent = `${activeTeacherName} · ${activeTeacherSubject}`;
    document.querySelector('#content-detail-title').textContent = btn.dataset.teacherSection;
    const message=document.querySelector('#content-detail-message');
    if(btn.dataset.teacherSection==='الدروس التفاعلية'){
      const tree=loadStudentTeacherTree(activeTeacherSubject,activeTeacherName);
      message.innerHTML='';
      const intro=document.createElement('p');intro.textContent='اختر القسم الذي تريد دراسته، ثم تنقل بين الأقسام المتفرعة حتى تصل إلى الدرس.';message.append(intro);
      const view=document.createElement('div');view.className='student-lesson-tree';message.append(view);
      const progressKey='doroosStudentLessonProgressV1::'+studentTeacherKey(activeTeacherSubject,activeTeacherName);
      let lessonProgress={lastId:'',completed:[]};
      try{lessonProgress=JSON.parse(localStorage.getItem(progressKey)||'{"lastId":"","completed":[]}')||lessonProgress;}catch(e){}
      if(!Array.isArray(lessonProgress.completed))lessonProgress.completed=[];
      const flattenLessons=(nodes,path=[])=>{const out=[];(nodes||[]).forEach((node,ni)=>{const next=[...path,node];(node.items||[]).forEach((item,ii)=>{if(item.kind!=='file'&&item.url)out.push({item,node,path:next,id:String(item.id||`${node.id||node.title}::${ii}::${item.title}`)});});out.push(...flattenLessons(node.subsections||[],next));});return out;};
      const allLessons=flattenLessons(tree);
      const saveProgress=()=>{try{localStorage.setItem(progressKey,JSON.stringify(lessonProgress));}catch(e){}};
      const completedIds=()=>new Set((lessonProgress.completed||[]).filter(id=>allLessons.some(x=>x.id===id)));
      const progressStats=()=>{const done=completedIds().size,total=allLessons.length;return {done,total,remaining:Math.max(0,total-done),percent:total?Math.round(done/total*100):0};};
      const makeProgressPanel=(compact=false)=>{
        const stats=progressStats();const panel=document.createElement('section');panel.className='student-progress-panel'+(compact?' compact':'');
        const top=document.createElement('div');top.className='student-progress-top';
        const heading=document.createElement('strong');heading.textContent='📊 تقدمك في هذه المادة';
        const percent=document.createElement('b');percent.textContent=stats.percent+'%';top.append(heading,percent);panel.append(top);
        const track=document.createElement('div');track.className='student-progress-track';track.setAttribute('role','progressbar');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');track.setAttribute('aria-valuenow',String(stats.percent));track.setAttribute('aria-label','نسبة إنجاز الدروس');
        const fill=document.createElement('span');fill.style.width=stats.percent+'%';track.append(fill);panel.append(track);
        const details=document.createElement('div');details.className='student-progress-details';details.textContent=`${stats.done} مكتمل · ${stats.remaining} متبقٍ · ${stats.total} درس`;panel.append(details);
        if(!compact&&lessonProgress.lastId){const last=allLessons.find(x=>x.id===lessonProgress.lastId);if(last){const resume=document.createElement('button');resume.type='button';resume.className='student-resume-lesson';resume.textContent='▶ متابعة من حيث توقفت';resume.addEventListener('click',()=>renderLessonPlayer(last));panel.append(resume);}}
        return panel;
      };
      const makeVideoEmbed=(raw)=>{try{const u=new URL(raw);const host=u.hostname.replace(/^www\./,'');let src=raw;if(host==='youtu.be'){src='https://www.youtube-nocookie.com/embed/'+u.pathname.slice(1).split('/')[0];}else if(host.endsWith('youtube.com')){let id=u.searchParams.get('v');if(!id&&u.pathname.includes('/embed/'))id=u.pathname.split('/embed/')[1].split('/')[0];if(id)src='https://www.youtube-nocookie.com/embed/'+id;}else if(host==='drive.google.com'){const m=u.pathname.match(/\/file\/d\/([^/]+)/);if(m)src='https://drive.google.com/file/d/'+m[1]+'/preview';}else if(host==='vimeo.com'||host==='player.vimeo.com'){const m=u.pathname.match(/(?:video\/)?(\d+)/);if(m)src='https://player.vimeo.com/video/'+m[1];}return src;}catch(e){return raw;}};
      function renderLessonPlayer(lesson){
        const index=allLessons.findIndex(x=>x.id===lesson.id);lessonProgress.lastId=lesson.id;saveProgress();
        const shell=document.createElement('div');shell.className='student-player-layout';
        const main=document.createElement('div');main.className='student-player-main';
        const heading=document.createElement('div');heading.className='student-player-heading';
        const title=document.createElement('h3');title.textContent=lesson.item.title;const crumb=document.createElement('p');crumb.textContent=lesson.path.map(x=>x.title).join(' ← ');heading.append(title,crumb);main.append(heading);
        const frame=document.createElement('div');frame.className='student-video-frame';const iframe=document.createElement('iframe');iframe.src=makeVideoEmbed(lesson.item.url);iframe.title=lesson.item.title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';frame.append(iframe);main.append(frame);
        const actions=document.createElement('div');actions.className='student-player-actions';
        const prev=document.createElement('button');prev.type='button';prev.textContent='← الدرس السابق';prev.disabled=index<=0;prev.addEventListener('click',()=>renderLessonPlayer(allLessons[index-1]));
        const done=document.createElement('button');done.type='button';done.className='student-mark-complete';const isDone=lessonProgress.completed.includes(lesson.id);done.textContent=isDone?'✓ مكتمل':'تحديد الدرس كمكتمل';if(isDone)done.classList.add('is-complete');done.addEventListener('click',()=>{if(lessonProgress.completed.includes(lesson.id)){lessonProgress.completed=lessonProgress.completed.filter(x=>x!==lesson.id);}else lessonProgress.completed.push(lesson.id);saveProgress();renderLessonPlayer(lesson);});
        const next=document.createElement('button');next.type='button';next.textContent='الدرس التالي →';next.disabled=index<0||index>=allLessons.length-1;next.addEventListener('click',()=>renderLessonPlayer(allLessons[index+1]));actions.append(prev,done,next);main.append(actions);
        const side=document.createElement('aside');side.className='student-player-sidebar';side.append(makeProgressPanel(true));const sideTitle=document.createElement('h3');sideTitle.textContent='قائمة الدروس';side.append(sideTitle);
        const list=document.createElement('div');list.className='student-player-lesson-list';allLessons.forEach((entry,i)=>{const b=document.createElement('button');b.type='button';b.className='student-player-lesson'+(entry.id===lesson.id?' active':'');const name=document.createElement('span');name.textContent=`${i+1}. ${entry.item.title}`;const status=document.createElement('small');status.textContent=lessonProgress.completed.includes(entry.id)?'✓ مكتمل':'▶ مشاهدة';b.append(name,status);b.addEventListener('click',()=>renderLessonPlayer(entry));list.append(b);});side.append(list);
        const pdfItems=(lesson.node.items||[]).filter(it=>it.kind==='file'&&(/\.pdf$/i.test(it.fileName||'')||(it.mime||'').includes('pdf')));
        if(pdfItems.length){const docs=document.createElement('div');docs.className='student-player-attachments';const h=document.createElement('h4');h.textContent='ملفات الدرس المرفقة';docs.append(h);pdfItems.forEach(file=>{const a=document.createElement('a');a.textContent='📄 '+file.title;a.href=file.dataUrl||'#';a.target='_blank';a.rel='noopener';if(!file.dataUrl)a.addEventListener('click',e=>e.preventDefault());docs.append(a);});main.append(docs);}
        shell.append(main,side);view.innerHTML='';const back=document.createElement('button');back.type='button';back.className='student-tree-back';back.textContent='← العودة إلى الأقسام';back.addEventListener('click',()=>showStudentLevel(tree,[]));view.append(back,shell);
      }
      function showStudentLevel(nodes,path){view.innerHTML='';view.append(makeProgressPanel(false));const back=document.createElement('button');back.type='button';back.className='student-tree-back';back.textContent=path.length?'← رجوع إلى القسم السابق':'العودة إلى قائمة الأقسام';back.hidden=!path.length;back.addEventListener('click',(event)=>{event.preventDefault();event.stopPropagation();showStudentLevel(path.length>1?path[path.length-2].subsections:tree,path.slice(0,-1));});view.append(back);
        if(!nodes.length){const empty=document.createElement('p');empty.textContent='لا توجد أقسام أو دروس مضافة هنا بعد.';view.append(empty);return;}
        nodes.forEach(node=>{const card=document.createElement('div');card.className='student-tree-card';const heading=document.createElement('strong');heading.textContent='📁 '+node.title;card.append(heading);if(node.subsections?.length){const open=document.createElement('button');open.type='button';open.textContent='فتح القسم ←';open.addEventListener('click',(event)=>{event.preventDefault();event.stopPropagation();showStudentLevel(node.subsections,[...path,node]);});card.append(open);} (node.items||[]).forEach(item=>{const a=document.createElement('a');a.textContent=(item.kind==='file'?'📎 ':'▶ ')+item.title;if(item.kind==='file'){a.href=item.dataUrl||'#';a.target='_blank';a.rel='noopener noreferrer';if(!item.dataUrl){a.addEventListener('click',async ev=>{ev.preventDefault();try{const db=await openStudentFileDB();const rec=await new Promise((resolve,reject)=>{const tx=db.transaction('files','readonly');const q=tx.objectStore('files').get(item.fileId);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});db.close();if(rec){const url=URL.createObjectURL(rec.file);const w=window.open(url,'_blank');if(!w){const dl=document.createElement('a');dl.href=url;dl.download=rec.name;dl.click();}setTimeout(()=>URL.revokeObjectURL(url),60000);}}catch(e){alert('تعذر فتح الملف المحفوظ على هذا الجهاز.');}});}}else{a.href='#';a.addEventListener('click',ev=>{ev.preventDefault();const id=String(item.id||`${node.id||node.title}::${(node.items||[]).indexOf(item)}::${item.title}`);const target=allLessons.find(x=>x.id===id)||allLessons.find(x=>x.item===item);if(target)renderLessonPlayer(target);});}card.append(a);});view.append(card);});}
      showStudentLevel(tree,[]);


    }else{message.textContent=`هذه صفحة ${btn.dataset.teacherSection} الخاصة بـ ${activeTeacherName}. ستظهر الملفات والمواد التعليمية هنا عند إضافتها.`;}
    showLibraryPage('content-detail-page');
  }));
  document.querySelector('#teacher-profile').hidden = false;
  document.querySelector('#teacher-content-hint').textContent = 'اختر أحد الأقسام لعرض محتوى المعلم. الأقسام جاهزة لاستقبال الملفات.';
  showLibraryPage('teacher-profile');
}
document.querySelectorAll('[data-subject]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    document.querySelectorAll('.subject-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    activeTeacherSubject = card.dataset.subject;
    const teachers = firstSecondaryTeachers[activeTeacherSubject] || [];
    document.querySelector('#teacher-subject-title').textContent = activeTeacherSubject;
    document.querySelector('#teacher-subject-kicker').textContent = 'الأول الثانوي';
    document.querySelector('#teacher-grid').innerHTML = teachers.map((teacher,i) => `<button type="button" class="teacher-card" data-teacher-index="${i}"><img class="teacher-card-photo" src="${teacher.image}" alt="${teacher.name}"><strong>${teacher.name}</strong><small>${activeTeacherSubject}</small><b>دخول إلى مكتبة المعلم ←</b></button>`).join('');
    document.querySelectorAll('[data-teacher-index]').forEach(btn => btn.addEventListener('click', () => showTeacherProfile(teachers[Number(btn.dataset.teacherIndex)])));
    document.querySelector('#first-secondary-teachers').hidden = false;
    document.querySelector('#teacher-profile').hidden = true;
    document.querySelector('#subject-hint').textContent = `تم اختيار مادة ${activeTeacherSubject}. اختر المعلم المطلوب.`;
    document.querySelector('#teacher-hint').textContent = `يوجد ${teachers.length} ${teachers.length === 1 ? 'معلم' : 'معلمين'} في مادة ${activeTeacherSubject}.`;
    showLibraryPage('first-secondary-teachers');
  });
});

document.querySelectorAll('[data-second-subject]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    document.querySelectorAll('.second-subject-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    document.querySelector('#second-subject-hint').textContent =
      `تم اختيار مادة ${card.dataset.secondSubject}. ستضاف ملفات المادة في هذه الصفحة.`;
    document.querySelector('#content-detail-kicker').textContent = 'الثاني الثانوي';
    document.querySelector('#content-detail-title').textContent = card.dataset.secondSubject;
    document.querySelector('#content-detail-message').textContent = `هذه صفحة مادة ${card.dataset.secondSubject}. ستظهر أقسامها وملفاتها عند تجهيزها.`;
    showLibraryPage('content-detail-page');
  });
});

document.querySelectorAll('[data-side-section]').forEach(item => {
  item.addEventListener('click', () => {
    const target = document.querySelector(`[data-subsection="${item.dataset.sideSection}"]`);
    if (target) target.click();
    document.querySelectorAll('.side-nav-item').forEach(navItem =>
      navItem.classList.toggle('active', navItem === item));
  });
});

// Teacher library: resource hub and personal workspace prototype.
const teacherResourceDescriptions = {
 'التحاضير والخطط اليومية':'تحاضير يومية منظمة تتضمن النتاجات التعليمية والتمهيد والشرح والأنشطة والتقويم.',
 'الخطط الفصلية والسنوية':'خطط لتوزيع الوحدات والدروس والنتاجات على مدار الفصل والعام الدراسي.',
 'أوراق العمل':'أوراق وأنشطة تدريبية يمكن تجهيزها للطباعة أو الاستخدام الرقمي.',
 'بنوك الأسئلة والاختبارات':'مصادر للأسئلة الموضوعية والمقالية ونماذج الاختبارات وأدوات التقييم.',
 'الكتب والأدلة المدرسية':'الكتب المدرسية الرسمية وأدلة المعلمين والمراجع المساندة.',
 'العروض التقديمية':'عروض تعليمية ووسائل بصرية تساعد في شرح المفاهيم.',
 'الدروس والأنشطة التفاعلية':'أنشطة رقمية ودروس تفاعلية وأفكار لتفعيل مشاركة الطلبة.',
 'استراتيجيات التدريس':'استراتيجيات تعلم نشط وإدارة صف وتمايز وممارسات تدريسية.'
};
document.querySelectorAll('[data-teacher-resource]').forEach(card => card.addEventListener('click', () => {
 const title=card.dataset.teacherResource; document.querySelector('#teacher-detail-kicker').textContent='مكتبة الموارد التعليمية'; document.querySelector('#teacher-detail-title').textContent=title; document.querySelector('#teacher-detail-description').textContent=teacherResourceDescriptions[title]||'موارد تعليمية للمعلم.'; showLibraryPage('teacher-library-detail');
}));
document.querySelectorAll('[data-workspace]').forEach(card => card.addEventListener('click', () => {
 const title=card.dataset.workspace; document.querySelector('#workspace-page-title').textContent=title; document.querySelector('#workspace-page-description').textContent=`هذه مساحتك لتنظيم ${title} وإدارتها.`; const isLessons=title==='دروسي'; document.querySelector('#teacher-video-tools').hidden=!isLessons; document.querySelector('#workspace-doc-tools').hidden=isLessons; document.querySelector('#workspace-notes-tools').hidden=isLessons || title!=='ملاحظاتي ومهامي'; setActiveWorkspace(title); showLibraryPage('teacher-workspace-page');
}));
// Teacher quick navigation: shortcuts to the teacher's own resources and workspace.
document.querySelector('[data-teacher-quick-home]')?.addEventListener('click',()=>showLibraryPage('teacher-library-dashboard'));
document.querySelectorAll('[data-teacher-quick-resource]').forEach(btn=>btn.addEventListener('click',()=>{const target=[...document.querySelectorAll('[data-teacher-resource]')].find(x=>x.dataset.teacherResource===btn.dataset.teacherQuickResource);target?.click();closeQuickNavAfterNavigation();}));
document.querySelectorAll('[data-teacher-quick-workspace]').forEach(btn=>btn.addEventListener('click',()=>{const target=[...document.querySelectorAll('[data-workspace]')].find(x=>x.dataset.workspace===btn.dataset.teacherQuickWorkspace);target?.click();closeQuickNavAfterNavigation();}));
document.querySelector('#workspace-local-save')?.addEventListener('click', () => {
 const title=document.querySelector('#workspace-note-title').value.trim(); const body=document.querySelector('#workspace-note-body').value.trim(); if(!title&&!body)return;
 const item=document.createElement('article'); item.className='workspace-local-item'; const h=document.createElement('strong'); h.textContent=title||'ملاحظة جديدة'; const p=document.createElement('p'); p.textContent=body; item.append(h,p); document.querySelector('#workspace-local-list').prepend(item); document.querySelector('#workspace-note-title').value=''; document.querySelector('#workspace-note-body').value='';
});


// Teacher workspace folders and document uploads (local preview until database integration).
const workspaceFolders = {};
let activeWorkspaceName = '';
let activeWorkspaceFolder = null;
const folderListEl = document.querySelector('#workspace-folder-list');
const folderFilesEl = document.querySelector('#workspace-folder-files');
const documentListEl = document.querySelector('#workspace-document-list');
function setActiveWorkspace(name){
 activeWorkspaceName=name;
 if(!workspaceFolders[name]) workspaceFolders[name]=[];
 activeWorkspaceFolder=null;
 document.querySelector('#workspace-folder-name').value='';
 document.querySelector('#workspace-document-upload').value='';
 folderFilesEl.hidden=true;
 renderWorkspaceFolders();
}
function renderWorkspaceFolders(){
 folderListEl.innerHTML='';
 const folders=workspaceFolders[activeWorkspaceName]||[];
 if(!folders.length){folderListEl.innerHTML='<p class="teacher-empty-note">لم تنشئ أقسامًا فرعية بعد. اكتب اسم القسم وأنشئه للبدء.</p>';return;}
 folders.forEach(folder=>{
  const b=document.createElement('button');b.type='button';b.className='workspace-folder-card'+(activeWorkspaceFolder===folder?' active':'');
  const name=document.createElement('strong');name.textContent='📁 '+folder.name;
  const count=document.createElement('small');count.textContent=`${folder.files.length} ملف`;
  const action=document.createElement('span');action.textContent='فتح القسم ←';
  b.append(name,count,action);b.addEventListener('click',()=>selectWorkspaceFolder(folder));folderListEl.append(b);
 });
}
function selectWorkspaceFolder(folder){
 activeWorkspaceFolder=folder;document.querySelector('#workspace-active-folder-title').textContent='ملفات: '+folder.name;folderFilesEl.hidden=false;document.querySelector('#workspace-document-upload').value='';renderWorkspaceFolders();renderWorkspaceDocuments();
}
function renderWorkspaceDocuments(){
 documentListEl.innerHTML='';
 if(!activeWorkspaceFolder)return;
 if(!activeWorkspaceFolder.files.length){documentListEl.innerHTML='<p class="teacher-empty-note">لا توجد ملفات في هذا القسم حتى الآن.</p>';return;}
 activeWorkspaceFolder.files.forEach(file=>{
  const row=document.createElement('div');row.className='workspace-document-item';const info=document.createElement('div');const title=document.createElement('strong');title.textContent=file.name;const meta=document.createElement('small');meta.textContent=file.type==='application/pdf'?'ملف PDF':(/\.docx?$/i.test(file.name)?'ملف Word':'ملف تعليمي');info.append(title,meta);const link=document.createElement('a');link.href=file.url;link.target='_blank';link.rel='noopener';link.textContent=file.type==='application/pdf'?'فتح / تحميل ↗':'تحميل الملف ↓';link.download=file.type==='application/pdf'?'':file.name;row.append(info,link);documentListEl.append(row);
 });
}
document.querySelector('#workspace-folder-add')?.addEventListener('click',()=>{
 const input=document.querySelector('#workspace-folder-name');const name=input.value.trim();if(!name)return;
 const folders=workspaceFolders[activeWorkspaceName]||(workspaceFolders[activeWorkspaceName]=[]);
 if(folders.some(f=>f.name===name)){alert('هذا القسم موجود بالفعل.');return;}
 const folder={name,files:[]};folders.push(folder);input.value='';selectWorkspaceFolder(folder);
});
document.querySelector('#workspace-document-upload')?.addEventListener('change',e=>{
 if(!activeWorkspaceFolder)return;
 const files=[...e.target.files];
 const invalid=files.filter(f=>!(/\.pdf$/i.test(f.name)||/\.docx?$/i.test(f.name)));
 if(invalid.length){alert('يسمح فقط برفع ملفات PDF وWord (DOC أو DOCX).');}
 files.filter(f=>!invalid.includes(f)).forEach(file=>activeWorkspaceFolder.files.push({name:file.name,type:file.type,url:URL.createObjectURL(file)}));
 renderWorkspaceDocuments();e.target.value='';
});


// Teacher lesson hierarchy: unlimited nested folders -> lessons/classes/quizzes.
const LESSON_TREE_KEY='doroosInteractiveTeacherLessonsV2';
let teacherMainSections=[];
try{teacherMainSections=JSON.parse(localStorage.getItem(LESSON_TREE_KEY)||'[]');if(!Array.isArray(teacherMainSections))teacherMainSections=[];}catch(e){teacherMainSections=[];}
let activeMainSection=null, activeSubsection=null;
let activeTreePath=[];
const mainSectionInput=document.querySelector('#teacher-main-section-title');
const mainSectionsEl=document.querySelector('#teacher-main-sections');
const teacherSubsectionPanel=document.querySelector('#teacher-subsection-panel');
const subsectionContent=document.querySelector('#teacher-subsection-content');
const subsectionListEl=document.querySelector('#teacher-subsections-list');
const teacherVideoList=document.querySelector('#teacher-video-list');
function saveTeacherTree(){try{localStorage.setItem(LESSON_TREE_KEY,JSON.stringify(teacherMainSections));}catch(e){document.querySelector('#teacher-section-feedback').textContent='تعذر الحفظ المحلي في هذا المتصفح.';}}
function makeFolder(title){return {title,subsections:[],items:[]};}
function isAllowedVideoHost(url, provider){
 try { const u=new URL(url); const host=u.hostname.toLowerCase().replace(/^www\./,'');
  if(provider==='youtube') return host==='youtube.com'||host==='m.youtube.com'||host==='youtu.be';
  if(provider==='drive') return host==='drive.google.com';
  if(provider==='vimeo') return host==='vimeo.com'||host==='player.vimeo.com';
 } catch(e){} return false;
}
function countDescendants(node){return (node.items?.length||0)+(node.subsections||[]).reduce((n,x)=>n+1+countDescendants(x),0);}
function renderMainSections(){
 mainSectionsEl.innerHTML='';
 if(!teacherMainSections.length){mainSectionsEl.innerHTML='<p class="teacher-empty-note">لم تنشئ أقسامًا بعد. ابدأ بإنشاء أول قسم رئيس.</p>';return;}
 teacherMainSections.forEach(section=>{const b=document.createElement('button');b.type='button';b.className='teacher-main-section-card'+(activeMainSection===section?' active':'');b.innerHTML='<strong></strong><small></small><span>فتح القسم ←</span>';b.querySelector('strong').textContent=section.title;b.querySelector('small').textContent=`${section.subsections.length} أقسام · ${countDescendants(section)} محتوى`;b.addEventListener('click',()=>selectMainSection(section));mainSectionsEl.append(b);});
}
function selectMainSection(section){activeMainSection=section;activeSubsection=section;activeTreePath=[section];document.querySelector('#teacher-selected-main-title').textContent=`محتويات: ${section.title}`;teacherSubsectionPanel.hidden=false;subsectionContent.hidden=false;renderMainSections();renderSubsections();renderLessonItems();}
function renderSubsections(){
 subsectionListEl.innerHTML='';
 const crumb=document.createElement('p');crumb.className='teacher-empty-note';crumb.textContent='المسار الحالي: '+activeTreePath.map(x=>x.title).join(' ← ');subsectionListEl.append(crumb);
 if(!activeSubsection.subsections.length){const empty=document.createElement('p');empty.className='teacher-empty-note';empty.textContent='لا توجد أقسام فرعية هنا بعد. يمكنك إنشاء قسم داخل هذا المستوى.';subsectionListEl.append(empty);}
 activeSubsection.subsections.forEach(sub=>{const b=document.createElement('button');b.type='button';b.className='teacher-subsection-card'+(activeSubsection===sub?' active':'');b.innerHTML='<strong></strong><small></small><span>فتح القسم ←</span>';b.querySelector('strong').textContent='📁 '+sub.title;b.querySelector('small').textContent=`${sub.subsections.length} أقسام فرعية · ${sub.items.length} عنصر`;b.addEventListener('click',()=>selectSubsection(sub));subsectionListEl.append(b);});
}
function selectSubsection(sub){activeSubsection=sub;activeTreePath.push(sub);document.querySelector('#teacher-selected-sub-title').textContent=`محتوى: ${sub.title}`;subsectionContent.hidden=false;document.querySelector('#teacher-video-feedback').textContent='';renderSubsections();renderLessonItems();}
function renderLessonItems(){teacherVideoList.innerHTML='';if(!activeSubsection)return;if(!activeSubsection.items.length){teacherVideoList.innerHTML='<p class="teacher-empty-note">لا توجد فيديوهات أو حصص في هذا القسم حتى الآن.</p>';return;}activeSubsection.items.forEach(item=>{const article=document.createElement('article');article.className='teacher-video-item';const info=document.createElement('div');const strong=document.createElement('strong');strong.textContent=item.title;const small=document.createElement('small');small.textContent=item.kind==='class'?'حصة تفاعلية / لقاء مباشر':item.kind==='quiz-builder'?`اختبار مبني على الموقع · ${item.questions.length} سؤال`:item.kind==='quiz-link'?'رابط اختبار خارجي':({'youtube':'يوتيوب','drive':'Google Drive','vimeo':'Vimeo'}[item.provider]||'فيديو');info.append(strong,small);const a=document.createElement('a');a.href=item.url||'#';a.target='_blank';a.rel='noopener noreferrer';a.textContent=item.kind==='quiz-builder'?'معاينة أسئلة الاختبار':item.kind==='class'?'فتح رابط الحصة ↗':item.kind==='quiz-link'?'فتح الاختبار ↗':'فتح الفيديو ↗';if(item.kind==='quiz-builder'){a.href='#';a.target='_self';a.addEventListener('click',e=>{e.preventDefault();alert(item.questions.map((q,i)=>`${i+1}. ${q.text}\n${q.type==='mcq'?q.options.join(' | '):q.type==='truefalse'?'صح / خطأ':'إجابة قصيرة'}\nالإجابة: ${q.correct}`).join('\n\n'));});}article.append(info,a);teacherVideoList.append(article);});}
document.querySelector('#teacher-main-section-add')?.addEventListener('click',()=>{const title=mainSectionInput.value.trim();const feedback=document.querySelector('#teacher-section-feedback');if(!title){feedback.textContent='اكتب اسم القسم الرئيس أولاً.';return;}if(teacherMainSections.some(s=>s.title===title)){feedback.textContent='هذا القسم موجود بالفعل.';return;}const section=makeFolder(title);teacherMainSections.push(section);mainSectionInput.value='';feedback.textContent='تم إنشاء القسم الرئيس.';saveTeacherTree();selectMainSection(section);});
document.querySelector('#teacher-subsection-add')?.addEventListener('click',()=>{if(!activeSubsection)return;const input=document.querySelector('#teacher-subsection-title');const title=input.value.trim();if(!title)return;if(activeSubsection.subsections.some(s=>s.title===title)){document.querySelector('#teacher-section-feedback').textContent='هذا القسم موجود بالفعل في المستوى الحالي.';return;}const sub=makeFolder(title);activeSubsection.subsections.push(sub);input.value='';document.querySelector('#teacher-section-feedback').textContent='تمت إضافة القسم الفرعي داخل: '+activeSubsection.title;saveTeacherTree();selectSubsection(sub);});
let teacherQuizDraft=[];
const lessonKind=document.querySelector('#teacher-lesson-kind');
const quizBuilder=document.querySelector('#teacher-quiz-builder');
const quizOptionsArea=document.querySelector('#teacher-quiz-options-area');
function updateLessonKindFields(){const k=lessonKind.value;document.querySelector('#teacher-video-source-fields').hidden=k!=='video';document.querySelector('#teacher-external-url-fields').hidden=k==='quiz-builder';quizBuilder.hidden=k!=='quiz-builder';document.querySelector('#teacher-video-add').hidden=k==='quiz-builder';document.querySelector('#teacher-video-url').placeholder=k==='class'?'رابط Zoom أو رابط الحصة':k==='quiz-link'?'رابط الاختبار':'https://...';}
lessonKind?.addEventListener('change',()=>{teacherQuizDraft=[];document.querySelector('#teacher-quiz-question-list').innerHTML='';document.querySelector('#teacher-quiz-feedback').textContent='';updateLessonKindFields();});
document.querySelector('#teacher-quiz-question-type')?.addEventListener('change',e=>{quizOptionsArea.hidden=e.target.value!=='mcq';document.querySelector('#teacher-quiz-correct').placeholder=e.target.value==='truefalse'?'اكتب: صح أو خطأ':e.target.value==='short'?'اكتب الإجابة النموذجية':'اكتب الإجابة الصحيحة كما تظهر ضمن الخيارات';});
document.querySelector('#teacher-quiz-add-question')?.addEventListener('click',()=>{const text=document.querySelector('#teacher-quiz-question').value.trim();const type=document.querySelector('#teacher-quiz-question-type').value;const options=document.querySelector('#teacher-quiz-options').value.split('\n').map(x=>x.trim()).filter(Boolean);const correct=document.querySelector('#teacher-quiz-correct').value.trim();const f=document.querySelector('#teacher-quiz-feedback');if(!text||!correct){f.textContent='اكتب السؤال والإجابة الصحيحة أولاً.';return;}if(type==='mcq'&&(options.length<2||!options.includes(correct))){f.textContent='أدخل خيارين على الأقل، وتأكد أن الإجابة الصحيحة موجودة ضمن الخيارات.';return;}if(type==='truefalse'&&!['صح','خطأ'].includes(correct)){f.textContent='في سؤال الصح والخطأ، اكتب الإجابة: صح أو خطأ.';return;}teacherQuizDraft.push({text,type,options,correct});document.querySelector('#teacher-quiz-question').value='';document.querySelector('#teacher-quiz-options').value='';document.querySelector('#teacher-quiz-correct').value='';f.textContent=`تمت إضافة السؤال. عدد الأسئلة: ${teacherQuizDraft.length}`;const list=document.querySelector('#teacher-quiz-question-list');const row=document.createElement('div');row.className='teacher-quiz-question';row.textContent=`${teacherQuizDraft.length}. ${text}`;list.append(row);});
document.querySelector('#teacher-quiz-finish')?.addEventListener('click',()=>{const title=document.querySelector('#teacher-video-title').value.trim();const f=document.querySelector('#teacher-video-feedback');if(!activeSubsection){f.textContent='أنشئ واختر قسمًا أولاً.';return;}if(!title){f.textContent='اكتب عنوان الاختبار.';return;}if(!teacherQuizDraft.length){f.textContent='أضف سؤالًا واحدًا على الأقل قبل حفظ الاختبار.';return;}activeSubsection.items.push({title,kind:'quiz-builder',questions:teacherQuizDraft.map(q=>({...q,options:[...q.options]}))});saveTeacherTree();teacherQuizDraft=[];document.querySelector('#teacher-video-title').value='';document.querySelector('#teacher-quiz-question-list').innerHTML='';document.querySelector('#teacher-quiz-feedback').textContent='';f.textContent='تم إنشاء الاختبار وإضافته إلى القسم.';lessonKind.value='video';updateLessonKindFields();renderSubsections();renderLessonItems();});
document.querySelector('#teacher-video-add')?.addEventListener('click',()=>{
 const title=document.querySelector('#teacher-video-title').value.trim();const kind=lessonKind.value;const provider=document.querySelector('#teacher-video-provider').value;const url=document.querySelector('#teacher-video-url').value.trim();const feedback=document.querySelector('#teacher-video-feedback');
 if(!activeSubsection){feedback.textContent='أنشئ قسمًا رئيسًا واختر أي مستوى لإضافة المحتوى.';return;}if(!title||!url){feedback.textContent='يرجى كتابة العنوان والرابط.';return;}
 if(kind==='video'&&!isAllowedVideoHost(url,provider)){feedback.textContent='الرابط لا يطابق المصدر المختار. اختر المصدر الصحيح أو أدخل رابطًا صالحًا.';return;}
 if(kind==='class'||kind==='quiz-link'){try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw 0;}catch(e){feedback.textContent='أدخل رابطًا صالحًا.';return;}}
 activeSubsection.items.push({title,kind,provider,url});saveTeacherTree();document.querySelector('#teacher-video-title').value='';document.querySelector('#teacher-video-url').value='';feedback.textContent='تمت إضافة المحتوى إلى القسم الفرعي.';renderSubsections();renderLessonItems();
});
updateLessonKindFields();

// Independent student-library content management. Never reads/writes the teacher-workspace tree.
const STUDENT_CONTENT_KEY='doroosStudentLibraryContentV1';
const STUDENT_FILE_DB='doroosStudentLibraryFilesV1';
let studentAdminTree=[], studentAdminNode=null, studentAdminPath=[];
function studentTeacherKey(subject,name,stage='الاول الثانوي'){return `${stage}::${subject}::${name}`;}
function readStudentContent(){try{if(window.DOROOS_STUDENT_CONTENT && typeof window.DOROOS_STUDENT_CONTENT==='object') return window.DOROOS_STUDENT_CONTENT; return JSON.parse(localStorage.getItem(STUDENT_CONTENT_KEY)||'{}')}catch(e){return {};}}
function currentStudentAdminTeacher(){const select=document.querySelector('#student-admin-teacher');return select.value==='__custom__'?document.querySelector('#student-admin-custom-teacher').value.trim():(select.hidden?document.querySelector('#student-admin-custom-teacher').value.trim():select.value);}
function saveStudentContent(){const all=readStudentContent();all[studentTeacherKey(document.querySelector('#student-admin-subject').value,currentStudentAdminTeacher(),document.querySelector('#student-admin-stage').value)]=studentAdminTree;localStorage.setItem(STUDENT_CONTENT_KEY,JSON.stringify(all));}
function loadStudentTeacherTree(subject,name,stage='الاول الثانوي'){const all=readStudentContent();const value=all[studentTeacherKey(subject,name,stage)];return Array.isArray(value)?value:[];}
function studentFolder(title){return {id:'s'+Date.now()+Math.random().toString(16).slice(2),title,subsections:[],items:[]};}
function openStudentAdmin(){document.querySelector('#student-content-admin').hidden=false;const subj=document.querySelector('#student-admin-subject');populateStudentAdminTeachers();loadStudentAdminSelection();showLibraryPage('student-content-admin');}
function populateStudentAdminTeachers(){
 const stage=document.querySelector('#student-admin-stage').value;
 const subj=document.querySelector('#student-admin-subject').value;
 const select=document.querySelector('#student-admin-teacher');
 const custom=document.querySelector('#student-admin-custom-teacher');
 const list=stage==='الاول الثانوي'?(firstSecondaryTeachers[subj]||[]):[];
 const previous=select.value;
 select.innerHTML='<option value="">اختر المعلم</option>'+list.map(t=>`<option value="${t.name.replaceAll('&','&amp;').replaceAll('\"','&quot;')}">${t.name}</option>`).join('')+'<option value="__custom__">+ إضافة اسم معلم آخر</option>';
 custom.hidden=true;custom.value='';
 if(list.some(t=>t.name===previous)) select.value=previous;
 else if(list.length===1) select.value=list[0].name;
 else select.value='';
 if(!list.length){select.hidden=true;custom.hidden=false;custom.placeholder='اكتب اسم المعلم لهذه المرحلة';}
 else select.hidden=false;
}
function loadStudentAdminSelection(){studentAdminTree=loadStudentTeacherTree(document.querySelector('#student-admin-subject').value,currentStudentAdminTeacher(),document.querySelector('#student-admin-stage').value);studentAdminNode=null;studentAdminPath=[];renderStudentAdminTree();renderStudentAdminItems();}
function renderStudentAdminTree(){const host=document.querySelector('#student-admin-tree');host.innerHTML='';const addNodes=(nodes,depth=0)=>nodes.forEach(n=>{const b=document.createElement('button');b.type='button';b.className='student-admin-tree-button'+(studentAdminNode===n?' active':'');b.style.marginInlineStart=(depth*16)+'px';b.textContent='📁 '+n.title;b.onclick=()=>{studentAdminNode=n;studentAdminPath=findStudentPath(studentAdminTree,n)||[];document.querySelector('#student-admin-current-title').textContent='محتوى: '+n.title;document.querySelector('#student-admin-path').textContent=studentAdminPath.map(x=>x.title).join(' ← ');renderStudentAdminTree();renderStudentAdminItems();};host.append(b);addNodes(n.subsections||[],depth+1);});addNodes(studentAdminTree);if(!studentAdminTree.length)host.textContent='لم تتم إضافة أقسام لهذا المعلم بعد.';}
function findStudentPath(nodes,target,path=[]){for(const n of nodes){const p=[...path,n];if(n===target)return p;const found=findStudentPath(n.subsections||[],target,p);if(found)return found;}return null;}
function renderStudentAdminItems(){const host=document.querySelector('#student-admin-items');host.innerHTML='';if(!studentAdminNode){host.textContent='اختر قسمًا لإضافة المحتوى.';return;}if(!studentAdminNode.items?.length){host.textContent='لا يوجد محتوى في هذا القسم بعد.';return;}studentAdminNode.items.forEach((it,i)=>{const row=document.createElement('div');row.className='student-admin-item';const label=document.createElement('span');label.textContent=(it.kind==='file'?'📎 ':'▶ ')+it.title;const del=document.createElement('button');del.type='button';del.textContent='حذف';del.onclick=()=>{studentAdminNode.items.splice(i,1);saveStudentContent();renderStudentAdminItems();};row.append(label,del);host.append(row);});}
function openStudentFileDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(STUDENT_FILE_DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('files',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function saveStudentFile(file){const db=await openStudentFileDB();const id='f'+Date.now()+Math.random().toString(16).slice(2);await new Promise((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put({id,file,name:file.name,type:file.type});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();return id;}

async function fileToDataUrl(file){return await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(file);});}
function exportStudentLibrary(){const data=readStudentContent();const source='window.DOROOS_STUDENT_CONTENT = '+JSON.stringify(data)+';\n';const blob=new Blob([source],{type:'text/javascript;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='student-content-published.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);document.querySelector('#student-admin-feedback').textContent='تم تجهيز ملف النشر. ارفع student-content-published.js بجانب index.html وملفات المكتبة على الاستضافة.';}
document.querySelector('#student-admin-publish')?.addEventListener('click',exportStudentLibrary);
document.querySelector('#open-student-content-admin')?.addEventListener('click',openStudentAdmin);
document.querySelector('#student-admin-stage')?.addEventListener('change',()=>{document.querySelector('#student-admin-teacher').value='';populateStudentAdminTeachers();loadStudentAdminSelection();});
document.querySelector('#student-admin-subject')?.addEventListener('change',()=>{document.querySelector('#student-admin-teacher').value='';populateStudentAdminTeachers();loadStudentAdminSelection();});
document.querySelector('#student-admin-teacher')?.addEventListener('change',()=>{const select=document.querySelector('#student-admin-teacher');const custom=document.querySelector('#student-admin-custom-teacher');custom.hidden=select.value!=='__custom__';if(select.value==='__custom__'){custom.focus();studentAdminTree=[];renderStudentAdminTree();renderStudentAdminItems();}else loadStudentAdminSelection();});
document.querySelector('#student-admin-custom-teacher')?.addEventListener('change',loadStudentAdminSelection);
document.querySelector('#student-admin-root-add')?.addEventListener('click',()=>{const input=document.querySelector('#student-admin-root-title');const title=input.value.trim();if(!title)return;studentAdminTree.push(studentFolder(title));input.value='';saveStudentContent();renderStudentAdminTree();});
document.querySelector('#student-admin-child-add')?.addEventListener('click',()=>{if(!studentAdminNode){document.querySelector('#student-admin-feedback').textContent='اختر قسمًا أولًا.';return;}const input=document.querySelector('#student-admin-child-title');const title=input.value.trim();if(!title)return;studentAdminNode.subsections.push(studentFolder(title));input.value='';saveStudentContent();renderStudentAdminTree();});
document.querySelector('#student-admin-item-kind')?.addEventListener('change',e=>{const isFile=e.target.value==='file';document.querySelector('#student-admin-url-wrap').hidden=isFile;document.querySelector('#student-admin-file-wrap').hidden=!isFile;});
document.querySelector('#student-admin-item-add')?.addEventListener('click',async()=>{const f=document.querySelector('#student-admin-feedback');if(!studentAdminNode){f.textContent='اختر القسم الذي تريد إضافة المحتوى إليه.';return;}const title=document.querySelector('#student-admin-item-title').value.trim();const kind=document.querySelector('#student-admin-item-kind').value;if(!title){f.textContent='اكتب عنوان المحتوى.';return;}let item={title,kind};if(kind==='file'){const file=document.querySelector('#student-admin-file').files[0];if(!file){f.textContent='اختر ملفًا من جهازك.';return;}try{item.dataUrl=await fileToDataUrl(file);item.fileName=file.name;item.mime=file.type;}catch(e){f.textContent='تعذر حفظ الملف محليًا في هذا المتصفح.';return;}}else{const url=document.querySelector('#student-admin-url').value.trim();try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw 0;item.url=url;}catch(e){f.textContent='أدخل رابطًا صحيحًا يبدأ بـ https://';return;}}studentAdminNode.items.push(item);saveStudentContent();document.querySelector('#student-admin-item-title').value='';document.querySelector('#student-admin-url').value='';document.querySelector('#student-admin-file').value='';f.textContent='تمت إضافة المحتوى إلى مكتبة الطالب بشكل مستقل.';renderStudentAdminItems();});

// Full navigation tree: every stage, subsection, grade and subject can be opened directly.
function clickBySelector(selector, value, attr) {
  const el = [...document.querySelectorAll(selector)].find(node => node.getAttribute(attr) === value);
  if (el) el.click();
  return !!el;
}
document.querySelectorAll('[data-nav-stage]').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('.side-nav-group');
    const willOpen = !group.classList.contains('expanded');
    // Close other main stages so the menu stays compact.
    document.querySelectorAll('.side-nav-group').forEach(item => {
      item.classList.remove('expanded');
      const stageButton = item.querySelector('.side-nav-stage');
      if (stageButton) stageButton.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      group.classList.add('expanded');
      btn.setAttribute('aria-expanded', 'true');
      clickBySelector('[data-stage]', btn.dataset.navStage, 'data-stage');
    }
    document.querySelectorAll('.side-nav-stage').forEach(x => x.classList.toggle('active', x === btn && willOpen));
    document.querySelectorAll('.side-nav-sub,.side-nav-leaves button').forEach(x => x.classList.remove('active'));
  });
});
document.querySelectorAll('[data-nav-sub]').forEach(btn => {
  btn.addEventListener('click', () => {
    const [stage, subsection] = btn.dataset.navSub.split('|');
    const stageButton = [...document.querySelectorAll('[data-nav-stage]')].find(x => x.dataset.navStage === stage);
    const group = stageButton?.closest('.side-nav-group');
    document.querySelectorAll('.side-nav-group').forEach(item => {
      item.classList.toggle('expanded', item === group);
      const b = item.querySelector('.side-nav-stage');
      if (b) b.setAttribute('aria-expanded', item === group ? 'true' : 'false');
    });
    clickBySelector('[data-stage]', stage, 'data-stage');
    clickBySelector('[data-subsection]', subsection, 'data-subsection');
    document.querySelectorAll('.side-nav-stage').forEach(x => x.classList.toggle('active', x.dataset.navStage === stage));
    document.querySelectorAll('.side-nav-sub').forEach(x => x.classList.toggle('active', x === btn));
    document.querySelectorAll('.side-nav-leaves button').forEach(x => x.classList.remove('active'));
  });
});
document.querySelectorAll('[data-nav-grade]').forEach(btn => {
  btn.addEventListener('click', () => {
    const mainStage = [...document.querySelectorAll('[data-nav-stage]')].find(x => x.dataset.navStage === 'المرحلة الأساسية');
    document.querySelectorAll('.side-nav-group').forEach(g => {
      const b = g.querySelector('.side-nav-stage');
      g.classList.toggle('expanded', b === mainStage);
      if (b) b.setAttribute('aria-expanded', b === mainStage ? 'true' : 'false');
    });
    clickBySelector('[data-stage]', 'المرحلة الأساسية', 'data-stage');
    clickBySelector('[data-subsection]', 'الدروس التفاعلية', 'data-subsection');
    clickBySelector('[data-grade]', btn.dataset.navGrade, 'data-grade');
    document.querySelectorAll('.side-nav-stage').forEach(x => x.classList.toggle('active', x.dataset.navStage === 'المرحلة الأساسية'));
    document.querySelectorAll('.side-nav-leaves button').forEach(x => x.classList.toggle('active', x === btn));
    document.querySelectorAll('.side-nav-sub').forEach(x => x.classList.toggle('active', x.dataset.navSub === 'المرحلة الأساسية|الدروس التفاعلية'));
  });
});
document.querySelectorAll('[data-nav-first-subject]').forEach(btn => {
  btn.addEventListener('click', () => {
    const mainStage = [...document.querySelectorAll('[data-nav-stage]')].find(x => x.dataset.navStage === 'الأول الثانوي');
    document.querySelectorAll('.side-nav-group').forEach(g => {
      const b = g.querySelector('.side-nav-stage');
      g.classList.toggle('expanded', b === mainStage);
      if (b) b.setAttribute('aria-expanded', b === mainStage ? 'true' : 'false');
    });
    clickBySelector('[data-stage]', 'الأول الثانوي', 'data-stage');
    clickBySelector('[data-subsection]', 'الدروس التفاعلية', 'data-subsection');
    const el = [...document.querySelectorAll('[data-subject]')].find(x => x.dataset.subject === btn.dataset.navFirstSubject);
    el?.click();
    document.querySelectorAll('.side-nav-stage').forEach(x => x.classList.toggle('active', x.dataset.navStage === 'الأول الثانوي'));
    document.querySelectorAll('.side-nav-leaves button').forEach(x => x.classList.toggle('active', x === btn));
    document.querySelectorAll('.side-nav-sub').forEach(x => x.classList.toggle('active', x.dataset.navSub === 'الأول الثانوي|الدروس التفاعلية'));
  });
});
document.querySelectorAll('[data-nav-second-subject]').forEach(btn => {
  btn.addEventListener('click', () => {
    const mainStage = [...document.querySelectorAll('[data-nav-stage]')].find(x => x.dataset.navStage === 'الثاني الثانوي');
    document.querySelectorAll('.side-nav-group').forEach(g => {
      const b = g.querySelector('.side-nav-stage');
      g.classList.toggle('expanded', b === mainStage);
      if (b) b.setAttribute('aria-expanded', b === mainStage ? 'true' : 'false');
    });
    clickBySelector('[data-stage]', 'الثاني الثانوي', 'data-stage');
    clickBySelector('[data-subsection]', 'الدروس التفاعلية', 'data-subsection');
    const el = [...document.querySelectorAll('[data-second-subject]')].find(x => x.dataset.secondSubject === btn.dataset.navSecondSubject);
    el?.click();
    document.querySelectorAll('.side-nav-stage').forEach(x => x.classList.toggle('active', x.dataset.navStage === 'الثاني الثانوي'));
    document.querySelectorAll('.side-nav-leaves button').forEach(x => x.classList.toggle('active', x === btn));
    document.querySelectorAll('.side-nav-sub').forEach(x => x.classList.toggle('active', x.dataset.navSub === 'الثاني الثانوي|الدروس التفاعلية'));
  });
});

// Compact vertical quick-nav toggle; expanded layout becomes a horizontal navigation dock.
const quickNav = document.querySelector('#section-side-nav');
const quickNavToggle = document.querySelector('#quick-nav-toggle');
quickNavToggle?.addEventListener('click', () => {
  const isOpen = quickNav.classList.toggle('expanded');
  quickNavToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('quick-nav-open', isOpen);
  quickNavToggle.querySelector('.quick-nav-toggle-label').textContent =
    isOpen ? 'إغلاق التنقل' : 'التنقل السريع';
  quickNavToggle.querySelector('.quick-nav-toggle-icon').textContent = isOpen ? '×' : '☰';
});
function closeQuickNavAfterNavigation() {
  if (quickNav?.classList.contains('expanded')) {
    quickNav.classList.remove('expanded');
    document.body.classList.remove('quick-nav-open');
    quickNavToggle?.setAttribute('aria-expanded', 'false');
    const label = quickNavToggle?.querySelector('.quick-nav-toggle-label');
    const icon = quickNavToggle?.querySelector('.quick-nav-toggle-icon');
    if (label) label.textContent = 'التنقل السريع';
    if (icon) icon.textContent = '☰';
  }
}
document.querySelectorAll('[data-nav-sub],[data-nav-grade],[data-nav-first-subject],[data-nav-second-subject]').forEach(button => {
  button.addEventListener('click', () => closeQuickNavAfterNavigation());
});

document.querySelectorAll('[data-expression-card]').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    const panel = document.querySelector('#expression-correction-panel');
    const label = document.querySelector('#expression-subject-label');
    if (label) label.textContent = `تصحيح التعبير لمادة ${button.dataset.expressionCard}`;
    if (panel) {
      panel.hidden = false;
      panel.scrollIntoView({behavior:'smooth',block:'center'});
    }
    closeQuickNavAfterNavigation();
  });
});

document.querySelectorAll('[data-expression-language]').forEach(card => {
  card.addEventListener('click', () => {
    const language = card.dataset.expressionLanguage;
    const hint = document.querySelector('#expression-selection-hint');
    if (hint) hint.textContent = `تم اختيار ${language}. ستُفتح مساحة كتابة التعبير والتصحيح الخاصة بهذه اللغة عند تجهيز الأداة.`;
    document.querySelector('#content-detail-kicker').textContent = 'تصحيح التعبير';
    document.querySelector('#content-detail-title').textContent = language;
    document.querySelector('#content-detail-message').textContent = `هذه صفحة تصحيح التعبير لمادة ${language}. ستتوفر أداة الكتابة والتصحيح عند تجهيزها.`;
    showLibraryPage('content-detail-page');
    document.querySelectorAll('.expression-language-card').forEach(item =>
      item.classList.toggle('selected', item === card));
  });
});

document.querySelector('#official-books-back')?.addEventListener('click', () => {
  goBackOnePage();
});

// Booking interface preview: no reservation is stored until backend/database integration.
document.querySelector('#booking-request')?.addEventListener('click', () => {
  const teacher = document.querySelector('#booking-teacher')?.value;
  const kind = document.querySelector('#booking-kind')?.value;
  const whatsapp = document.querySelector('#booking-whatsapp')?.value.trim();
  const time = document.querySelector('#booking-time')?.value;
  const notice = document.querySelector('#booking-notice');
  const digits = (whatsapp || '').replace(/[^0-9]/g, '');
  if (!teacher || !kind || !whatsapp || digits.length < 8 || digits.length > 15 || !time) {
    notice.textContent = 'يرجى اختيار المعلم ونوع الحصة، وإدخال رقم واتساب صحيح، وتحديد الوقت المفضل.';
    return;
  }
  notice.textContent = `اكتملت معاينة طلبك: ${teacher} · ${kind} · واتساب: ${whatsapp} · ${time}. لن يتم إرسال أو حفظ الطلب فعلياً حتى ربط قاعدة البيانات.`;
});
