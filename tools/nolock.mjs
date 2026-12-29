// Подмена захвата курсора в проверках. Edge даже в --headless=new берёт в рамку настоящую мышь хозяина компьютера,
// поэтому игра должна считать, что захват состоялся, а системный курсор трогать нельзя. Вызывать до перехода на страницу:
// const p = await noLock(await context.newPage())
export async function noLock(page) {
  await page.addInitScript(() => {
    let held = null
    const tell = () => setTimeout(() => document.dispatchEvent(new Event('pointerlockchange')))
    Object.defineProperty(Document.prototype, 'pointerLockElement', { configurable: true, get: () => held })
    Element.prototype.requestPointerLock = function () { held = this; tell(); return Promise.resolve() }
    Document.prototype.exitPointerLock = () => { if (held) { held = null; tell() } }
  })
  return page
}
