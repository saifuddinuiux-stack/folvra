const { spawnSync } = require("child_process");

function token() {
  const r = spawnSync("git", ["credential", "fill"], { input: "protocol=https\nhost=github.com\n\n", encoding: "utf8" });
  return /password=(.*)/.exec(r.stdout || "")?.[1]?.trim();
}

async function api(path, opts = {}) {
  const res = await fetch("https://api.github.com" + path, {
    ...opts,
    headers: {
      Authorization: "Bearer " + token(),
      Accept: "application/vnd.github+json",
      "User-Agent": "folvra-clone",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(opts.headers || {}),
    },
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: res.status, body };
}

(async () => {
  const repo = "/repos/saifuddinuiux-stack/folvra";
  const put = await api(repo + "/pages", {
    method: "PUT",
    body: JSON.stringify({ build_type: "workflow" }),
  });
  console.log("set build_type", put.status, JSON.stringify(put.body).slice(0, 200));
  const info = await api(repo + "/pages");
  console.log("pages", info.status, info.body.build_type, info.body.html_url, info.body.status);
})();
