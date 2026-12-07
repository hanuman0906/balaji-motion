import sys, asyncio
from playwright.async_api import async_playwright
URL = sys.argv[1]; out = sys.argv[2]   # out prefix dir
async def run(p, name, vw, vh, mobile):
    b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--no-sandbox"])
    ctx = await b.new_context(viewport={"width":vw,"height":vh}, device_scale_factor=2 if mobile else 1, is_mobile=mobile, has_touch=mobile)
    pg = await ctx.new_page(); errs=[]; bad=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status>=400 else None)
    await pg.goto(URL, wait_until="networkidle"); await pg.wait_for_timeout(2000)
    y = await pg.evaluate("document.querySelector('#owner').getBoundingClientRect().top + scrollY - 20")
    # scroll in steps so ScrollTriggers fire
    for s in range(0,int(y),600):
        await pg.evaluate(f"window.scrollTo(0,{s})"); await pg.wait_for_timeout(150)
    await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(3200)
    if not mobile:
        box = await pg.evaluate("(()=>{const r=document.querySelector('.owner-card').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
        await pg.mouse.move(box[0]+box[2]*0.8, box[1]+box[3]*0.25, steps=8); await pg.wait_for_timeout(1200)
    await pg.screenshot(path=f"{out}-{name}.png")
    print(name, "errors", errs[:5], "bad", bad[:5])
    await b.close()
async def main():
    async with async_playwright() as p:
        await run(p,"desktop",1440,900,False); await run(p,"mobile",390,844,True)
asyncio.run(main())
