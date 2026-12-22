/* Joins src/ into one page. docs/index.html is the website and the Android app's only asset. */
const fs=require('fs'),path=require('path'),src=f=>fs.readFileSync(path.join(__dirname,'src',f),'utf8');
const JS=['data-foods.js','data-recipes.js','data-guide.js','data-more.js','data-world.js','data-more2.js','data-tech.js','data-soups-lazy.js','data-taste.js','data-creators.js','data-baking.js','data-foundations.js','data-party.js','data-full.js','data-full2.js','data-rewrites.js','data-rewrites2.js','data-signs.js','data-course.js','data-course2.js','data-video.js','engine-data.js','engine.js','engine-views.js','wing-data.js','wing.js','draw.js','data-wire.js','wing-views.js','journal.js','mykitchen.js','share.js','watch.js','data-video2.js','course.js','ask.js','chef-data.js','chef.js','tutor.js','app.js'].filter(f=>fs.existsSync(path.join(__dirname,'src',f)));
const font=(f,fam,w,st='normal')=>`@font-face{font-family:"${fam}";font-weight:${w};font-style:${st};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname,'src','fonts',f+'.woff2')).toString('base64')}) format("woff2")}`;
const FONTS='<style id="fonts">'+[font('young-serif','Young Serif','400'),font('source-serif','Source Serif 4','200 900'),font('source-serif-italic','Source Serif 4','200 900','italic'),font('instrument-sans','Instrument Sans','400 700')].join('\n')+'</style>';
const page=src('shell.html').replace('<!--FONTS-->',()=>FONTS).replace('<!--DRAWDEFS-->',()=>/const DAH='([^\n]*)';/.exec(src('draw.js'))[1]).replace('/*CSS*/',()=>src('style.css')).replace('/*JS*/',()=>JS.map(src).join('\n'));
fs.mkdirSync(path.join(__dirname,'docs'),{recursive:true});fs.mkdirSync(path.join(__dirname,'dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'dist','hearth.html'),page);
fs.writeFileSync(path.join(__dirname,'docs','index.html'),'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"></head><body>\n'+page+'\n</body></html>\n');
fs.writeFileSync(path.join(__dirname,'docs','.nojekyll'),'');
console.log((page.length/1024).toFixed(0)+'KB');
