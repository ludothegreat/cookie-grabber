document.addEventListener("DOMContentLoaded", async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  const url = new URL(tab.url);
  document.getElementById("domain").textContent = url.hostname;

  document.getElementById("copy").addEventListener("click", async () => {
    const cookies = await browser.cookies.getAll({ url: tab.url });

    const json = JSON.stringify(cookies.map(c => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      path: c.path,
      secure: c.secure,
      httpOnly: c.httpOnly,
      expirationDate: c.expirationDate,
      sameSite: c.sameSite
    })), null, 2);

    await navigator.clipboard.writeText(json);

    document.getElementById("count").textContent = `${cookies.length} cookie${cookies.length !== 1 ? "s" : ""}`;
    document.getElementById("status").textContent = "Copied!";
    setTimeout(() => { document.getElementById("status").textContent = ""; }, 2000);
  });
});
