"""Run after npm run build. Uses only the built app and a localhost HTTP server."""
import os, threading, functools, pathlib, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory='docs'))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%s/'%server.server_port
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 t=b.new_page(viewport={'width':1440,'height':1000})
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.on('response',lambda r: errors.append((r.url,r.status)) if r.status>=400 else None)
 t.set_default_timeout(4000)
 def btn(s):return t.get_by_role('button',name=s,exact=True).first
 def click(s):btn(s).click()
 def check(s): t.get_by_text(s,exact=False).first.wait_for()
 def nav(s):t.locator('.Top,.mobileTop').get_by_role('button',name=s,exact=True).click()
 def reset():
  click('个人中心');click('恢复初始演示');click('确认恢复');check('今日新增失物')
 t.goto(url,wait_until='networkidle')
 print('loaded',t.title(),len(t.locator('img').all()),'images')
 assert t.evaluate('Array.from(document.querySelectorAll("main img")).every(x=>x.complete&&x.naturalWidth>0&&x.getBoundingClientRect().width>0&&x.getBoundingClientRect().height>0)')
 for node in ['482','618']:
  assert t.locator(f'[data-id="{node}"]').evaluate("el=>getComputedStyle(el).backgroundImage !== 'none'")
 for w in [1440,1280,1024,768,390,320]:
  t.set_viewport_size(dict(width=w,height=900))
  t.wait_for_timeout(180)
  for label in ['失物管理','AI匹配','审核中心','数据分析','首页']:
   nav(label)
   t.wait_for_timeout(320 if w>=940 else 80)
   selected=t.locator('nav button[aria-current="page"]')
   assert selected.count()==1 and selected.inner_text()==label
   if w>=940:
    assert selected.bounding_box()==t.locator('.navPill').bounding_box()
    assert selected.evaluate('''button=>{
     const style=getComputedStyle(button)
     const icon=getComputedStyle(button.querySelector('.navIcon'))
     return style.backgroundColor==='rgba(0, 0, 0, 0)' && style.boxShadow==='none' &&
       style.color===icon.backgroundColor && icon.maskImage!=='none'
    }'''), (label,w)
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(label,w)
   if label!='首页': assert t.locator('h1').inner_text()==label
  print('layout',w,'OK')
 for w in [1440,390]:
  t.set_viewport_size(dict(width=w,height=1000));t.wait_for_timeout(200)
  click('下一条匹配');check('周同学');click('查看详情');check('黑色双肩包');t.keyboard.press('Escape')
  click('下一条匹配');click('下一条匹配')
  click('后台私信');t.locator('textarea').fill('演示草稿');click('保存草稿');click('后台私信')
  assert t.locator('textarea').input_value()=='演示草稿'
  click('关闭');click('电话联系');click('起草私信');click('关闭')
  click('标记确认');click('提交结果');check('已确认');t.reload(wait_until='networkidle');check('已确认')
  click('排除认定');click('提交结果');check('已排除')
  click('通知');check('已排除 · 白色无线耳机');click('关闭')
  click('待审核失物');assert '12 条' in t.locator('main footer').inner_text()
  click('下一页');click('上一页')
  nav('首页');click('异常认领申请');t.locator('.row').first.click();t.locator('select').first.select_option(label='已驳回');click('提交结果');check('请填写处理说明');t.locator('textarea').fill('信息不符');click('提交结果')
  click('已处理记录');check('已驳回')
  nav('失物管理');click('登记失物');t.get_by_label('物品名称').fill('蓝色笔盒');t.get_by_label('拾取地点').fill('东门');click('提交登记')
  check('蓝色笔盒');t.locator('.row').first.click();t.locator('dialog').get_by_text('人工复核').click();click('提交结果');check('已发布')
  nav('首页')
  field=t.locator('input').first
  field.fill('蓝色笔盒');field.press('Enter');check('蓝色笔盒');assert t.locator('.row').count()==1
  t.get_by_label('列表搜索').fill('不存在的失物');check('没有符合条件的记录');click('查看全部')
  nav('数据分析');t.get_by_label('选择学期').select_option(index=1);t.locator('.week').first.click();check('第1周 · 新增 6')
  with t.expect_download() as d:click('导出趋势数据')
  assert '1,6,5' in d.value.path().read_text()
  reset()
  print('flow',w,'OK')
 assert not errors,errors
 b.close()
server.shutdown()
