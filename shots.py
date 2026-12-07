import sys, asyncio
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:9120/balaji-motion/"
async def run(p, name, vw, vh, mobile):
    b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--no-sandbox"])
    ctx = await b.new_context(viewport={"width":vw,"height":vh}, device_scale_factor=2 if mobile else 1, is_mobile=mobile, has_touch=mobile)
    pg = await ctx.new_page()
    errs=[]; bad=[]
    pg.on("console", lambda m: errs.append(m.text) if m.type in("error","warning") else None)
    pg.on("pageerror", lambda e: errs.append("PAGEERR "+str(e)))
    pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status>=400 else None)
    await pg.goto(URL, wait_until="networkidle")
    await pg.wait_for_timeout(3500)
    total = await pg.evaluate("document.documentElement.scrollHeight")
    print(name,"height",total)
    y=0;i=0
    while y < total:
        await pg.evaluate(f"window.scrollTo(0,{y})")
        await pg.wait_for_timeout(1700 if i else 300)
        await pg.screenshot(path=f"preview/{name}-{i:02d}.png")
        y+=int(vh*0.9); i+=1
    sw = await pg.evaluate("document.documentElement.scrollWidth")
    print(name,"scrollWidth",sw,"vw",vw,"errors",errs[:8],"bad",bad[:8])
    await b.close()
async def main():
    async with async_playwright() as p:
        await run(p,"desktop",1440,900,False)
        await run(p,"mobile",390,844,True)
asyncio.run(main())
