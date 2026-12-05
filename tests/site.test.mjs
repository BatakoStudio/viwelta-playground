import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {stripTypeScriptTypes} from 'node:module';
import {JSDOM} from 'jsdom';
import {entryLanguage} from '../src/scripts/language.mjs';
import {courses} from '../src/data/courses.ts';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=join(root,'dist');
function files(dir) {return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
function page(path, beforeParse) {return new JSDOM(readFileSync(join(dist,path),'utf8'),{url:`https://practice.example/${path.replace(/index.html$/,'')}`,runScripts:'outside-only',beforeParse});}
const source=stripTypeScriptTypes(readFileSync(join(root,'src/scripts/tutorial.ts'),'utf8'));

test('language negotiation respects explicit choices and browser preference order',()=>{
 assert.equal(entryLanguage(null,['ja-JP','en-US']),'ja');
 assert.equal(entryLanguage(null,['en-US','ja-JP']),'en');
 assert.equal(entryLanguage(null,['fr-FR','ja']),'ja');
 assert.equal(entryLanguage(null,['fr-FR']),'en');
 assert.equal(entryLanguage('en',['ja-JP']),'en');
 assert.equal(entryLanguage('ja',['en-US']),'ja');
 assert.equal(entryLanguage('invalid',[]),'en');
});
test('all built internal links and script/style assets exist, and fragments resolve',()=>{
 const pages=files(dist).filter(f=>f.endsWith('.html'));
 assert.equal(pages.length,34);
 for(const file of pages){
  const dom=new JSDOM(readFileSync(file,'utf8'));
  for(const link of dom.window.document.querySelectorAll('a[href^="https://viwelta.batako.net/"]')) {
   assert.equal(link.target,'_blank',`${file}: documentation must open in another tab`);
   assert.ok(link.relList.contains('noopener'));
   const url=new URL(link.href);
   const slug=url.pathname.split('/').filter(Boolean).at(-1);
   const target=url.pathname.includes('/docs/') ? join(root,'../doc/versioned_docs/version-1.0',`${slug}.md`) : join(root,'../doc/src/pages',`${slug}.md`);
   assert.ok(existsSync(target),`Missing documentation: ${link.href}`);
  }
  for(const el of dom.window.document.querySelectorAll('a[href],script[src],link[href]')){
   const ref=el.getAttribute('href')??el.getAttribute('src');
   if(!ref || !ref.startsWith('/') && !ref.startsWith('#'))continue;
   const url=new URL(ref,'https://practice.example/'+file.slice(dist.length+1).replace(/index.html$/,''));
   let target=join(dist,url.pathname);
   if(url.pathname.endsWith('/'))target=join(target,'index.html');
   assert.ok(existsSync(target),`${file}: missing ${ref}`);
   if(url.hash && target.endsWith('.html')){
    const targetDom=new JSDOM(readFileSync(target,'utf8'));
    assert.ok(targetDom.window.document.getElementById(url.hash.slice(1)),`${file}: missing fragment ${ref}`);
    targetDom.window.close();
   }
  }
  dom.window.close();
 }
});
test('each language has setup from installation and independent practice courses',()=>{
 for(const lang of ['en','ja']){
  const home=page(`${lang}/index.html`);
  const links=[...home.window.document.querySelectorAll('.course-card')];
  assert.equal(links.length,11);
  for(const link of links){
   const path=link.getAttribute('href').slice(1);
   const dom=page(`${path}index.html`);
   const d=dom.window.document;
   assert.equal(d.documentElement.lang,lang);
   const course=courses.find(c=>path.includes(`/courses/${c.id}/`));
   assert.equal(d.querySelectorAll('[data-step]').length,course.steps.length);
   for(const instructions of d.querySelectorAll('.instructions')) assert.ok(instructions.children.length>=2);
   for(const step of d.querySelectorAll('.guide-step')) {
    const reference=step.querySelector('.step-reference a');
    assert.equal(reference.target,'_blank');
    assert.ok(reference.href.includes(lang==='ja' ? '/ja/docs/' : '/docs/'));
   }
   assert.ok(d.querySelector('.more-help a').getAttribute('href').endsWith(`/docs/${course.doc}`));
   if(course.id==='basics'){
    assert.equal(d.querySelector('.setup-explainer'),null);
    assert.ok(d.querySelector('.lesson-layout.panel-only'));
    assert.equal(d.querySelector('.availability').closest('[data-step]').dataset.step,'0');
    assert.match(d.querySelector('[data-step="0"] .expected').textContent,lang==='ja'?/下の動作確認欄/:/status panel below/);
    assert.equal(d.querySelector('.practice-area'),null);
    assert.match(d.querySelector('[data-step="0"]').textContent,lang === 'ja' ? /拡張機能/ : /extension/);
    assert.match(d.querySelector('[data-step="0"]').textContent,lang === 'ja' ? /機能拡張を管理/ : /Manage Extensions/);
    dom.window.close();
    continue;
   }
   const reading=['scroll','speech','favorites','chain'].includes(course.id);
   const paginated=['favorites','chain'].includes(course.id);
   assert.equal(Boolean(d.querySelector('#practice-banner')),course.id==='hide');
   assert.equal(Boolean(d.querySelector('#practice-toggle')),course.id==='shortcuts');
   assert.equal(Boolean(d.querySelector('#practice-reading')),reading);
   assert.equal(Boolean(d.querySelector('.chapter-list')),paginated);
   assert.equal(Boolean(d.querySelector('.story-pagination')),paginated);
   assert.equal(Boolean(d.querySelector('.practice-area')),['hide','shortcuts','create-shortcut','scroll','speech','favorites','chain'].includes(course.id));
   if(reading) assert.ok(d.querySelector('#practice-reading').textContent.length>400);
   if(paginated){
    assert.ok(d.querySelector('#practice-next[rel="next"]'));
    const last=page(`${path.replace(/1\/$/,'3/')}index.html`);
    assert.equal(last.window.document.querySelector('#practice-next'),null);
    assert.ok(last.window.document.querySelector('.story-end'));
    last.window.close();
   }
   dom.window.close();
  }
  home.window.close();
 }
});
test('steps resume across chapter and language changes, with independent course progress',()=>{
 const dom=page('en/courses/favorites/1/index.html');
 dom.window.eval(source);
 const d=dom.window.document;
 assert.equal(d.querySelector('[data-step="0"]').hidden,false);
 d.querySelector('[data-step="0"] [data-next]').click();
 assert.equal(d.querySelector('[data-step="1"]').hidden,false);
 assert.equal(dom.window.localStorage.getItem('viwelta-playground-step:v3:favorites'),'1');
 const restored=page('ja/courses/favorites/2/index.html',w=>w.localStorage.setItem('viwelta-playground-step:v3:favorites','1'));
 restored.window.eval(source);
 assert.equal(restored.window.document.querySelector('[data-step="1"]').hidden,false);
 const other=page('en/courses/hide/1/index.html',w=>w.localStorage.setItem('viwelta-playground-step:v3:favorites','1'));
 other.window.eval(source);
 assert.equal(other.window.document.querySelector('[data-step="0"]').hidden,false);
 d.querySelector('[data-step="1"] [data-next]').click();
 for(let index=2; index<d.querySelectorAll('[data-step]').length; index++) d.querySelector(`[data-step="${index}"] [data-next]`).click();
 assert.equal(d.querySelector('.completion').hidden,false);
 d.querySelector('[data-restart]').click();
 assert.equal(d.querySelector('[data-step="0"]').hidden,false);
 for(const instance of [dom,restored,other])instance.window.close();
});
test('tutorial works without storage and practice control remains a real operable button',()=>{
 const dom=page('ja/courses/shortcuts/1/index.html',w=>Object.defineProperty(w,'localStorage',{get(){throw new Error('disabled');}}));
 dom.window.eval(source);
 const d=dom.window.document;
 d.querySelector('[data-step="0"] [data-next]').click();
 assert.equal(d.querySelector('[data-step="1"]').hidden,false);
 d.querySelector('#practice-toggle').click();
 assert.equal(d.querySelector('#practice-note').hidden,false);
 assert.equal(d.querySelector('#practice-toggle').getAttribute('aria-expanded'),'true');
 d.querySelector('#practice-toggle').click();
 assert.equal(d.querySelector('#practice-note').hidden,true);
 dom.window.close();
});

test('extra hide practice appears after finishing, survives reload, and hides when restarting',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/hide/1/index.html`);
  dom.window.eval(source);
  const d=dom.window.document;
  const extra=d.querySelector('[data-free-practice]');
  assert.equal(d.querySelectorAll('#practice-banner').length,1);
  assert.ok(d.querySelector('[data-practice-dock] #practice-banner'));
  assert.equal(extra.closest('[data-practice-dock]'),null);
  assert.equal(extra.hidden,true);
  for(let i=0;i<d.querySelectorAll('[data-step]').length;i++){
   assert.equal(extra.hidden,true);
   d.querySelector(`[data-step="${i}"] [data-next]`).click();
  }
  assert.equal(extra.hidden,false);
  assert.equal(extra.querySelectorAll('.hide-example').length,3);
  const ids=[...extra.querySelectorAll('.hide-example')].map(el=>el.id);
  assert.equal(new Set(ids).size,3);
  assert.equal(d.querySelector('.extra-practice-link').hash,'#free-practice');
  const saved=dom.window.localStorage.getItem('viwelta-playground-step:v3:hide');
  const restored=page(`${lang}/courses/hide/1/index.html`,w=>w.localStorage.setItem('viwelta-playground-step:v3:hide',saved));
  restored.window.eval(source);
  assert.equal(restored.window.document.querySelector('[data-free-practice]').hidden,false);
  d.querySelector('[data-restart]').click();
  assert.equal(extra.hidden,true);
  dom.window.close();restored.window.close();
 }
});

test('every other course reveals its own two practice tasks only after completion',async()=>{
 for(const lang of ['en','ja']) for(const course of courses.filter(c=>!['hide','shortcuts','create-shortcut'].includes(c.id))){
  const dom=page(`${lang}/courses/${course.id}/1/index.html`);
  dom.window.eval(source);
  const d=dom.window.document;
  const practice=d.querySelector('[data-free-practice]');
  assert.equal(practice.hidden,true);
  if(course.id==='basics'){
   const script=readFileSync(join(root,'src/components/DemoSetup.astro'),'utf8').split('<script>')[1].split('</script>')[0];
   dom.window.eval(stripTypeScriptTypes(script));
   d.documentElement.dataset.viweltaDemoStatus='loaded';
   await Promise.resolve();
  }
  for(let i=0;i<course.steps.length;i++)d.querySelector(`[data-step="${i}"] [data-next]`).click();
  assert.equal(practice.hidden,false);
  assert.equal(practice.querySelectorAll('.exercise-card').length,2);
  for(const exercise of practice.querySelectorAll('.exercise-card')){
   assert.equal(exercise.querySelectorAll('details').length,2);
   assert.ok([...exercise.querySelectorAll('details')].every(detail=>!detail.open));
  }
  assert.equal(d.querySelector('#practice-extra-toggle'),null);
  d.querySelector('[data-restart]').click();
  assert.equal(practice.hidden,true);
  dom.window.close();
 }
});

test('sitemap lists both languages, correct alternates and an origin shared with robots.txt',()=>{
 const robots=readFileSync(join(dist,'robots.txt'),'utf8');
 const indexURL=new URL(/^Sitemap: (.+)$/m.exec(robots)[1]);
 const index=new JSDOM(readFileSync(join(dist,'sitemap-index.xml'),'utf8'),{contentType:'application/xml'});
 const locations=[...index.window.document.getElementsByTagName('loc')].map(el=>new URL(el.textContent));
 assert.equal(locations.length,1);
 for(const location of locations){
  assert.equal(location.origin,indexURL.origin);
  const sitemap=new JSDOM(readFileSync(join(dist,location.pathname),'utf8'),{contentType:'application/xml'});
  const urls=[...sitemap.window.document.getElementsByTagName('url')];
  assert.equal(urls.length,32);
  for(const entry of urls){
   const url=new URL(entry.getElementsByTagName('loc')[0].textContent);
   assert.equal(url.origin,indexURL.origin);
   assert.match(url.pathname,/^\/(en|ja)\//);
   assert.ok(existsSync(join(dist,url.pathname,'index.html')));
   const alternates=[...entry.getElementsByTagNameNS('http://www.w3.org/1999/xhtml','link')];
   assert.deepEqual(alternates.map(el=>el.getAttribute('hreflang')).sort(),['en','ja']);
   for(const alternate of alternates){
    const target=new URL(alternate.getAttribute('href'));
    assert.equal(target.origin,indexURL.origin);
    assert.ok(existsSync(join(dist,target.pathname,'index.html')));
    assert.equal(target.pathname.replace(/^\/(en|ja)\//,'/'),url.pathname.replace(/^\/(en|ja)\//,'/'));
   }
  }
  sitemap.window.close();
 }
 index.window.close();
});

test('availability distinguishes a response from timeout and can recover without writing data',()=>{
 const availability=stripTypeScriptTypes(readFileSync(join(root,'src/scripts/availability.ts'),'utf8'));
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/basics/1/index.html`);
  const w=dom.window,d=w.document;let pending;
  w.setTimeout=fn=>{pending=fn;return 1;};w.clearTimeout=()=>{pending=undefined;};
  w.eval(availability);
  assert.equal(d.querySelector('[data-check-availability]').disabled,true);
  pending();
  assert.match(d.querySelector('[data-availability-status]').textContent,lang==='ja'?/確認できません/:/could not be confirmed/);
  d.addEventListener('viwelta:check',()=>d.dispatchEvent(new w.CustomEvent('viwelta:ready')));
  d.querySelector('[data-check-availability]').click();
  assert.match(d.querySelector('[data-availability-status]').textContent,lang==='ja'?/使用できます/:/is available/);
  assert.equal(d.querySelector('[data-availability-skip]').hidden,false);
  assert.equal(w.localStorage.length,0);
  assert.equal(new URL(w.location.href).searchParams.has('viwelta-demo'),false);
  dom.window.close();
 }
});

test('setup requires approval before completion and demo loading keeps the current course',async()=>{
 const demoSource=readFileSync(join(root,'src/components/DemoSetup.astro'),'utf8').split('<script>')[1].split('</script>')[0];
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/basics/1/index.html`),w=dom.window,d=w.document;
  w.history.replaceState(null,'',`/${lang}/courses/basics/1/#step-5`);
  w.eval(source);w.eval(stripTypeScriptTypes(demoSource));
  const finish=d.querySelector('[data-demo-complete]');
  assert.equal(finish.disabled,true);finish.click();assert.equal(d.querySelector('.completion').hidden,true);
  const url=new URL(d.querySelector('.demo-setup a.button').href);
  assert.equal(url.pathname,`/${lang}/courses/basics/1/`);assert.equal(url.hash,'#step-5');
  assert.equal(url.searchParams.get('viwelta-demo'),'1');
  d.documentElement.dataset.viweltaDemoStatus='loaded';
  await Promise.resolve();
  assert.equal(finish.disabled,false);
  assert.equal(d.querySelector('[data-demo-practice]').hidden,false);
  assert.match(d.querySelector('[data-demo-practice]').href,/courses\/shortcuts\/1\/#step-1$/);
  finish.click();assert.equal(d.querySelector('.completion').hidden,false);
  dom.window.close();
 }
});

test('fresh setup entry starts at the page top and consumes the reset flag before demo navigation',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/basics/1/index.html`),w=dom.window,d=w.document;
  const scrolls=[];w.scrollTo=(...args)=>scrolls.push(args);
  w.localStorage.setItem('viwelta-playground-step:v3:basics','4');
  w.history.replaceState(null,'',`/${lang}/courses/basics/1/?start=1#step-3`);
  w.eval(source);
  assert.equal(d.querySelector('[data-step="0"]').hidden,false);
  assert.equal(d.querySelector('.completion').hidden,true);
  assert.equal(w.location.hash,'');
  assert.equal(new URL(w.location.href).searchParams.has('start'),false);
  assert.deepEqual(scrolls,[[0,0]]);
  w.dispatchEvent(new w.Event('pageshow'));
  assert.deepEqual(scrolls,[[0,0],[0,0]]);
  d.querySelector('[data-step-link="4"]').click();
  assert.equal(d.querySelector('[data-step="4"]').hidden,false);
  assert.equal(w.location.hash,'#step-5');
  assert.equal(new URL(w.location.href).searchParams.has('start'),false);
  dom.window.close();
 }
});

test('shortcut courses keep one operable target with their steps and replace registration exercises with a course',()=>{
 for(const lang of ['en','ja'])for(const course of ['shortcuts','create-shortcut']){
  const dom=page(`${lang}/courses/${course}/1/index.html`),w=dom.window,d=w.document;
  const dock=d.querySelector('[data-practice-dock]');
  assert.ok(dock.closest('.guide'));
  dock.getBoundingClientRect=()=>({height:210});
  w.eval(source);
  assert.equal(d.querySelector('[data-course]').style.getPropertyValue('--practice-offset'),'246px');
  const id=course==='shortcuts'?'practice-toggle':'practice-create-toggle';
  const note=course==='shortcuts'?'practice-note':'practice-create-note';
  assert.equal(d.querySelectorAll(`#${id}`).length,1);
  assert.equal(d.querySelector('[data-free-practice]'),null);
  const steps=[...d.querySelectorAll('[data-step]')];
  for(let i=0;i<steps.length;i++){
   assert.equal(steps[i].hidden,false);
   d.getElementById(id).click();assert.equal(d.getElementById(note).hidden,false);
   d.getElementById(id).click();assert.equal(d.getElementById(note).hidden,true);
   steps[i].querySelector('[data-next]').click();
  }
  assert.equal(d.querySelector('.completion').hidden,false);
  if(course==='shortcuts')assert.ok(d.querySelector('.course-recommendation a[href*="create-shortcut"]'));
  dom.window.close();
 }
});

test('guide return links scroll to the current step, including repeated returns and completion',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/scroll/1/index.html`);
  const d=dom.window.document;
  const scrolled=[];
  dom.window.HTMLElement.prototype.scrollIntoView=function(){scrolled.push(this.id);};
  dom.window.eval(source);
  const returns=[...d.querySelectorAll('[data-guide-return]')];
  assert.equal(returns.length,1);
  const steps=[...d.querySelectorAll('[data-step]')];
  for(const step of steps){
   for(const link of returns){
    assert.equal(link.hash,`#${step.id}`);
    link.click();link.click();
    assert.deepEqual(scrolled.slice(-2),[step.id,step.id]);
    assert.equal(d.activeElement,step);
   }
   step.querySelector('[data-next]').click();
  }
  for(const link of returns){
   assert.equal(link.hash,'#course-complete');
   link.click();
   assert.equal(scrolled.at(-1),'course-complete');
  }
  dom.window.close();
 }
});

test('content return links go to the story top in every reading course and chapter',()=>{
 for(const lang of ['en','ja']) for(const course of ['scroll','speech','favorites','chain']) {
  for(const chapter of (['favorites','chain'].includes(course) ? [1,2,3] : [1])) {
   const dom=page(`${lang}/courses/${course}/${chapter}/index.html`);
   const d=dom.window.document;
   const calls=[];
   dom.window.HTMLElement.prototype.scrollIntoView=function(options){calls.push({id:this.id,...options});};
   dom.window.eval(source);
   const link=d.querySelector('[data-content-return]');
   const next=d.querySelector('[data-next]');
   next.click();
   const current=d.querySelector('[data-step]:not([hidden])');
   calls.length=0;
   assert.equal(link.hash,'#practice-story');
   link.click();link.click();
   assert.equal(calls.length,2);
   for(const call of calls){assert.equal(call.id,'practice-story');assert.equal(call.block,'start');}
   assert.equal(d.activeElement.id,'practice-story');
   assert.equal(current.hidden,false);
   dom.window.close();
  }
 }
});

test('article target links explicitly align the body start on every tap',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/speech/1/index.html`);
  const d=dom.window.document;
  const calls=[];
  dom.window.HTMLElement.prototype.scrollIntoView=function(options){calls.push({id:this.id,...options});};
  dom.window.eval(source);
  const link=d.querySelector('.practice-target-link');
  assert.equal(link.hash,'#practice-reading');
  assert.ok(!link.textContent.includes('↓'));
  link.click();link.click();
  assert.equal(calls.length,2);
  for(const call of calls){
   assert.equal(call.id,'practice-reading');
   assert.equal(call.block,'start');
  }
  assert.equal(d.querySelector('[data-step="0"]').hidden,false);
  dom.window.close();
 }
});

test('favorites uses the course heading and distinct story chapter titles for saved pages',()=>{
 for(const lang of ['en','ja']){
  const headings=[];
  for(const chapter of [1,2,3]){
   const dom=page(`${lang}/courses/favorites/${chapter}/index.html`);
   const d=dom.window.document;
   const heading=d.querySelector('main h1').textContent;
   assert.equal(heading,lang==='ja'?'お気に入りを使う':'Save your reading position');
   const chapterTitle=d.querySelector('#practice-chapter-title').textContent;
   headings.push(chapterTitle);
   assert.ok(chapterTitle.includes(lang==='ja'?`第${chapter}話`:`Chapter ${chapter}`));
   assert.ok(d.querySelector('#practice-chapter-title + .chapter-list'));
   assert.ok(d.title.includes(heading));
   const move=d.querySelector('[data-step="3"] a.button');
   if(chapter!==3) assert.equal(move.getAttribute('href'),`/${lang}/courses/favorites/3/#step-4`);
   else assert.equal(move,null);
   dom.window.close();
  }
  assert.equal(new Set(headings).size,3);
 }
});

test('panel movement is taught during setup and first in layout, with help in every course',()=>{
 for(const lang of ['en','ja']){
  const basics=page(`${lang}/courses/basics/1/index.html`);
  assert.match(basics.window.document.querySelector('[data-step="2"] .instructions').textContent,lang==='ja'?/移動ハンドル/:/drag handle/);
  basics.window.close();
  const layout=page(`${lang}/courses/layout/1/index.html`,w=>w.localStorage.setItem('viwelta-playground-step:v3:layout','2'));
  layout.window.eval(source);
  const d=layout.window.document;
  assert.equal(d.querySelector('[data-step="0"]').hidden,false);
  assert.match(d.querySelector('[data-step="0"] h2').textContent,lang==='ja'?/パネルを別の隅/:/Move the panel/);
  assert.match(d.querySelector('.panel-help').textContent,lang==='ja'?/移動ハンドル/:/drag handle/);
  d.querySelector('[data-step="0"] [data-next]').click();
  assert.equal(layout.window.localStorage.getItem('viwelta-playground-step:v4:layout'),'1');
  layout.window.close();
 }
});

const themeSource=readFileSync(join(root,'public/theme.js'),'utf8');
test('theme follows the system, remembers explicit choices, and updates across tabs and languages',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/index.html`),w=dom.window,d=w.document;
  const system=new w.EventTarget();system.matches=true;
  w.matchMedia=()=>system;
  w.eval(themeSource);
  assert.equal(d.documentElement.dataset.theme,'dark');
  d.dispatchEvent(new w.Event('DOMContentLoaded'));
  const toggle=d.querySelector('[data-theme-toggle]');
  assert.equal(d.documentElement.dataset.themeChoice,'system');
  assert.equal(toggle.hidden,false);
  system.matches=false;system.dispatchEvent(new w.Event('change'));
  assert.equal(d.documentElement.dataset.theme,'light');
  toggle.click();toggle.click();
  assert.equal(w.localStorage.getItem('viwelta-playground-theme'),'dark');
  system.dispatchEvent(new w.Event('change'));
  assert.equal(d.documentElement.dataset.theme,'dark');
  const restored=page(`${lang==='ja'?'en':'ja'}/courses/shortcuts/1/index.html`,other=>{
   other.matchMedia=()=>({matches:false,addEventListener(){}});
   other.localStorage.setItem('viwelta-playground-theme','dark');
  });
  restored.window.eval(themeSource);
  assert.equal(restored.window.document.documentElement.dataset.theme,'dark');
  w.dispatchEvent(new w.StorageEvent('storage',{key:'viwelta-playground-theme',newValue:'light'}));
  assert.equal(d.documentElement.dataset.themeChoice,'light');
  assert.equal(d.documentElement.dataset.theme,'light');
  w.dispatchEvent(new w.StorageEvent('storage',{key:null}));
  assert.equal(d.documentElement.dataset.themeChoice,'system');
  system.matches=true;system.dispatchEvent(new w.Event('change'));
  assert.equal(d.documentElement.dataset.theme,'dark');
  toggle.click();
  assert.equal(d.documentElement.dataset.theme,'light');
  dom.window.close();restored.window.close();
 }
});
test('theme still works with blocked storage and invalid preferences use the system',()=>{
 for(const blocked of [true,false]){
  const dom=page('ja/index.html',w=>{
   w.matchMedia=()=>({matches:true,addEventListener(){}});
   if(blocked)Object.defineProperty(w,'localStorage',{get(){throw new Error('disabled');}});
   else w.localStorage.setItem('viwelta-playground-theme','invalid');
  });
  const w=dom.window,d=w.document;
  w.eval(themeSource);d.dispatchEvent(new w.Event('DOMContentLoaded'));
  assert.equal(d.documentElement.dataset.theme,'dark');
  const toggle=d.querySelector('[data-theme-toggle]');
  toggle.click();
  assert.equal(d.documentElement.dataset.theme,'light');
  assert.ok(d.querySelector('head script[src="/theme.js"]'));
  dom.window.close();
 }
});

test('instruction icons match demo characters and control paths in the extension',async()=>{
 const {instructionIcons,instructionParts}=await import('../src/data/instructionIcons.ts');
 const core=readFileSync(join(root,'../../SafariExtension/Sources/picker-core.ts'),'utf8');
 const controls=['element-picker','favorites'].map(name=>readFileSync(join(root,`../../SafariExtension/Sources/${name}.ts`),'utf8')).join('\n');
 for(const icon of instructionIcons){
  if(icon.character && icon.id!=='more'){
   const samples=[...core.matchAll(/common\("([^"]+)", "([^"]+)", "([^"]+)", "([^"]+)"\)/g)];
   const sample=samples.find(match=>JSON.parse(`"${match[2]}"`)===icon.label[0]);
   assert.ok(sample,icon.id);
   assert.equal(JSON.parse(`"${sample[4]}"`),icon.character);
  }
  for(const path of icon.paths||[])assert.ok(controls.includes(path),`${icon.id}: control path differs from app`);
 }
 assert.equal(instructionParts('「操作後に自動スクロールを再開」をオフにします。','ja').some(part=>part.icon),false);
 assert.equal(instructionParts('自分で選んだアイコン（答えを開く）','ja').some(part=>part.icon),false);
});

test('course instructions and exercise hints render app icons with readable names in both languages',()=>{
 for(const lang of ['en','ja']){
  for(const course of courses){
   const dom=page(`${lang}/courses/${course.id}/1/index.html`);
   const d=dom.window.document;
   const references=[...d.querySelectorAll('.guide [data-instruction-icon]')];
   assert.ok(references.length>0,`${lang}/${course.id}`);
   for(const reference of references){
    assert.ok(reference.querySelector('[aria-hidden="true"]'));
    assert.match(reference.textContent,/[(（].+[)）]/);
    assert.equal(reference.querySelector('button,a'),null);
   }
   if(course.id==='create-shortcut')assert.equal(d.querySelector('[data-instruction-icon="note"]'),null);
   if(course.id==='scroll')assert.equal(d.querySelector('.sample-note [data-instruction-icon="auto"] .instruction-icon').textContent,'⇣');
   if(course.id==='tags')assert.ok(d.querySelector('.exercise-card [data-instruction-icon="edit"]'));
   dom.window.close();
  }
 }
});

test('favorites keep Step 4 when a saved Chapter 2 URL contains Step 3',()=>{
 for(const lang of ['en','ja']){
  const dom=page(`${lang}/courses/favorites/2/index.html`,w=>{
   w.localStorage.setItem('viwelta-playground-step:v3:favorites','3');
   w.history.replaceState(null,'',`/${lang}/courses/favorites/2/#step-3`);
  });
  const w=dom.window,d=w.document;
  w.eval(source);
  assert.equal(d.querySelector('[data-step="3"]').hidden,false);
  assert.equal(w.location.hash,'#step-4');
  assert.equal(w.localStorage.getItem('viwelta-playground-step:v3:favorites'),'3');
  // Explicit step navigation remains available, including moving backward.
  d.querySelector('[data-step-link="1"]').click();
  assert.equal(d.querySelector('[data-step="1"]').hidden,false);
  assert.equal(w.localStorage.getItem('viwelta-playground-step:v3:favorites'),'1');
  dom.window.close();
 }
});

test('favorites preserve completion on saved URLs but allow restart and fresh entry',()=>{
 for(const mode of ['complete','fresh','no-storage']){
  const dom=page('ja/courses/favorites/2/index.html',w=>{
   if(mode==='no-storage')Object.defineProperty(w,'localStorage',{get(){throw new Error('disabled');}});
   else w.localStorage.setItem('viwelta-playground-step:v3:favorites','4');
   w.history.replaceState(null,'',`/ja/courses/favorites/2/${mode==='fresh'?'?start=1':''}#step-3`);
  });
  const d=dom.window.document;
  dom.window.eval(source);
  if(mode==='complete'){
   assert.equal(d.querySelector('.completion').hidden,false);
   d.querySelector('[data-restart]').click();
   assert.equal(d.querySelector('[data-step="0"]').hidden,false);
  } else assert.equal(d.querySelector(`[data-step="${mode==='fresh'?0:2}"]`).hidden,false);
  dom.window.close();
 }
});

test('course suggestions stay available during steps and completion without resetting progress',()=>{
 for(const lang of ['en','ja'])for(const [index,course] of courses.entries()){
  const dom=page(`${lang}/courses/${course.id}/1/index.html`);
  const w=dom.window,d=w.document;
  w.eval(source);
  const card=d.querySelector('.guide .course-recommendation a');
  assert.ok(card);
  assert.equal(card.closest('[hidden],[data-step],.completion'),null);
  assert.equal(card.getAttribute('href'),index+1<courses.length?`/${lang}/courses/${courses[index+1].id}/1/`:`/${lang}/`);
  assert.ok(card.querySelector('h2').textContent.trim());
  assert.ok(card.querySelector('p').textContent.trim());
  const key=`viwelta-playground-step:${course.id==='templates'?'v5':['layout','basics','speech','tags'].includes(course.id)?'v4':'v3'}:${course.id}`;
  d.querySelector('[data-step-link="1"]').click();
  assert.equal(w.localStorage.getItem(key),'1');
  assert.equal(card.closest('[hidden]'),null);
  // Complete via step navigation rather than requiring demo approval in setup.
  d.querySelector(`[data-step-link="${course.steps.length-1}"]`).click();
  const done=d.querySelector(`[data-step="${course.steps.length-1}"] [data-next]`);
  done.disabled=false;done.click();
  assert.equal(d.querySelector('.completion').hidden,false);
  assert.equal(card.closest('[hidden]'),null);
  dom.window.close();
 }
});

test('connected-actions Steps 1 and 4 scroll to the same story heading on every chapter',()=>{
 for(const lang of ['en','ja'])for(const chapter of [1,2,3]){
  const dom=page(`${lang}/courses/chain/${chapter}/index.html`);
  const d=dom.window.document,calls=[];
  dom.window.HTMLElement.prototype.scrollIntoView=function(options){calls.push({id:this.id,...options});};
  dom.window.eval(source);
  d.querySelector('[data-step-link="3"]').click();
  calls.length=0;
  const link=d.querySelector('[data-step="3"] .practice-target-link');
  assert.equal(link.hash,d.querySelector('[data-step="0"] .practice-target-link').hash);
  assert.equal(link.hash,'#story-title');
  assert.equal(d.querySelectorAll('.chapter-list a').length,3);
  link.click();link.click();
  assert.equal(calls.length,2);
  for(const call of calls){assert.equal(call.id,'story-title');assert.equal(call.block,'start');}
  assert.equal(d.querySelector('[data-step="3"]').hidden,false);
  dom.window.close();
 }
});

test('demo controls distinguish legacy, reset, unknown and failed operations without resetting course progress',async()=>{
 const demoSource=stripTypeScriptTypes(readFileSync(join(root,'src/components/DemoSetup.astro'),'utf8').split('<script>')[1].split('</script>')[0]);
 for(const lang of ['ja','en'])for(const capability of ['add','reset','unknown']){
  const dom=page(`${lang}/courses/basics/1/index.html`),w=dom.window,d=w.document;
  w.localStorage.setItem('viwelta-playground-step:v4:basics','4');
  w.eval(source);w.eval(demoSource);
  const action=d.querySelector('[data-demo-action]');
  assert.equal(action.getAttribute('aria-disabled'),'true');
  if(capability!=='unknown'){
   if(capability==='reset')d.documentElement.dataset.viweltaDemoMode='reset';
   d.documentElement.dataset.viweltaAvailable='ready';
   d.dispatchEvent(new w.CustomEvent('viwelta:ready'));
   await Promise.resolve();
   assert.equal(action.getAttribute('aria-disabled'),'false');
   assert.equal(new URL(action.href).searchParams.get('viwelta-demo'),capability==='reset'?'reset':'1');
   assert.equal(d.querySelector('[data-demo-reset-warning]').hidden,capability!=='reset');
   const copy=d.querySelector('[data-demo-legacy-text]').textContent;
   assert.match(copy,capability==='reset'?(lang==='ja'?/置き換わり/:/replace/):(lang==='ja'?/既存データは残り/:/Existing data is kept/));
   d.documentElement.dataset.viweltaDemoStatus='error';await Promise.resolve();
   assert.match(d.querySelector('[data-demo-status]').textContent,lang==='ja'?/完了できません/:/did not finish/);
   assert.equal(d.querySelector('[data-demo-complete]').disabled,true);
   d.documentElement.dataset.viweltaDemoStatus='loaded';await Promise.resolve();
   assert.equal(d.querySelector('[data-demo-complete]').disabled,false);
   assert.match(d.querySelector('[data-demo-status]').textContent,capability==='reset'?(lang==='ja'?/初期状態に戻しました/:/has been reset/):(lang==='ja'?/追加しました/:/has been added/));
  }else{
   action.click();assert.equal(action.getAttribute('aria-disabled'),'true');
  }
  assert.equal(w.localStorage.getItem('viwelta-playground-step:v4:basics'),'4');
  dom.window.close();
 }
});

test('local demo actions stay on the current host and preserve the lesson path',()=>{
 const demoSource=stripTypeScriptTypes(readFileSync(join(root,'src/components/DemoSetup.astro'),'utf8').split('<script>')[1].split('</script>')[0]);
 for(const origin of ['http://localhost:4321','http://127.0.0.1:4321']){
  const dom=new JSDOM(readFileSync(join(dist,'ja/courses/favorites/2/index.html'),'utf8'),{url:`${origin}/ja/courses/favorites/2/`,runScripts:'outside-only'});
  const d=dom.window.document;
  d.documentElement.dataset.viweltaAvailable='ready';
  d.documentElement.dataset.viweltaDemoMode='reset';
  dom.window.eval(demoSource);
  const url=new URL(d.querySelector('[data-demo-action]').href);
  assert.equal(url.origin,origin);
  assert.equal(url.pathname,'/ja/courses/favorites/2/');
  assert.equal(url.searchParams.get('viwelta-demo'),'reset');
  dom.window.close();
 }
});

test('an unanswered app check offers an enabled retry button, not a disabled action link',()=>{
 const demoSource=stripTypeScriptTypes(readFileSync(join(root,'src/components/DemoSetup.astro'),'utf8').split('<script>')[1].split('</script>')[0]);
 for(const lang of ['ja','en']){
  const dom=page(`${lang}/index.html`),w=dom.window,d=w.document,timers=[];
  w.setTimeout=callback=>{timers.push(callback);return timers.length;};
  w.clearTimeout=()=>{};
  let checks=0;
  d.addEventListener('viwelta:check',()=>{checks++;});
  w.eval(demoSource);
  timers.at(-1)();
  const retry=d.querySelector('[data-demo-recheck]'),action=d.querySelector('[data-demo-action]');
  assert.equal(retry.tagName,'BUTTON');assert.equal(retry.hidden,false);assert.equal(retry.disabled,false);
  assert.notEqual(retry.getAttribute('aria-disabled'),'true');assert.equal(action.hidden,true);
  retry.click();assert.equal(checks,2);
  d.documentElement.dataset.viweltaDemoMode='reset';
  d.documentElement.dataset.viweltaAvailable='ready';
  d.dispatchEvent(new w.CustomEvent('viwelta:ready'));
  assert.equal(retry.hidden,true);assert.equal(action.hidden,false);assert.equal(action.getAttribute('aria-disabled'),'false');
  dom.window.close();
 }
});
