import fs from "fs"
import path from "path"

function patchFile(filePath, replacements) {
  if (!fs.existsSync(filePath)) return
  let content = fs.readFileSync(filePath, "utf8")
  let changed = false
  for (const { name, search, replace } of replacements) {
    if (content.includes(replace)) continue
    if (typeof search === "string") {
      if (content.includes(search)) {
        content = content.replace(search, replace)
        changed = true
      } else {
        console.warn(
          `[Patch] Missed (${name || "unnamed"}) in ${path.relative(process.cwd(), filePath)}`,
        )
      }
    } else if (search instanceof RegExp) {
      if (search.test(content)) {
        content = content.replace(search, replace)
        changed = true
      } else {
        console.warn(
          `[Patch] Missed (${name || "unnamed"}) in ${path.relative(process.cwd(), filePath)}`,
        )
      }
    }
  }
  if (changed) {
    fs.writeFileSync(filePath, content, "utf8")
    console.log(`[Patch] Updated: ${path.relative(process.cwd(), filePath)}`)
  }
}

// 1. Graph: halo stroke on labels, faster zoom visibility curve, and IT/EN language isolation
const graphFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/graph/dist/index.js"),
  path.join(process.cwd(), "node_modules/@quartz-community/graph/dist/components/index.js"),
]
for (const file of graphFiles) {
  patchFile(file, [
    // 1.1 Text creation: dark halo stroke for readability over links
    {
      name: "graph-text-halo",
      search: `style:{fontSize:Hu*15,fill:ot.color,fontFamily:et},resolution:window.devicePixelRatio*4`,
      replace: `style:{fontSize:Hu*15,fill:ot.color,fontFamily:et,stroke:{color:"#030611",width:4,join:"round"}},resolution:window.devicePixelRatio*4`,
    },
    // 1.2 Zoom handler: labels fade in smoothly once zoomed in (k * opacityScale > 1)
    {
      name: "graph-zoom-curve",
      search: `su=Math.max((B.k*zu-1)/3.75,0)`,
      replace: `su=Math.max(0,Math.min(1,(B.k*zu-1)/.6))`,
    },
    // 1.3 Language filter: isolate nodes by language (and exclude folder/tag nodes)
    {
      name: "graph-lang-nodes",
      search: `try{tu=ju(await fetchData)}catch(D){return console.error("[Graph] Error loading data:",D),function(){}}`,
      replace: `try{var _raw=ju(await fetchData);tu=new Map;var _cur=C||(typeof document!=="undefined"&&document.body?.dataset?.slug)||"";var _isIt=_cur.startsWith("it/")||_cur==="it";var _isEn=_cur.startsWith("en/")||_cur==="en";_raw.forEach(function(_v,_k){if(_k==="/"||_k.endsWith("/")||_k==="it"||_k==="en")return;if(_k.startsWith("tags/"))return;if(_isIt&&(_k.startsWith("en/")||_k==="en"))return;if(_isEn&&(_k.startsWith("it/")||_k==="it"))return;tu.set(_k,_v)})}catch(D){return console.error("[Graph] Error loading data:",D),function(){}}`,
    },
    // 1.4 Link filter: prevent direct cross-language edges between Italian and English notes
    {
      name: "graph-lang-links",
      search: `for(let a of s.links||[]){let c=$(a);e.has(c)&&o(f,c)}`,
      replace: `let _isItL=f.startsWith("it/")||f==="it",_isEnL=f.startsWith("en/")||f==="en";for(let a of s.links||[]){let c=$(a);let _isItC=c.startsWith("it/")||c==="it",_isEnC=c.startsWith("en/")||c==="en";if((_isItL&&_isEnC)||(_isEnL&&_isItC))continue;e.has(c)&&o(f,c)}`,
    },
  ])
}

// 2. Explorer: filter other-language nodes from trie rendering
const explorerFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/explorer/dist/index.js"),
  path.join(process.cwd(), "node_modules/@quartz-community/explorer/dist/components/index.js"),
]
for (const file of explorerFiles) {
  patchFile(file, [
    {
      name: "explorer-lang-filter",
      search: `function su(u,e,t,n,r,i="",o){let l=o?.folder,d=o?.file;if(!l||!d)return;let s=i?i+"/"+u.slugSegment:u.slugSegment,D=y(t);`,
      replace: `function su(u,e,t,n,r,i="",o){let l=o?.folder,d=o?.file;if(!l||!d)return;let s=i?i+"/"+u.slugSegment:u.slugSegment,D=y(t);let _cur=D||(typeof document!=="undefined"&&document.body?.dataset?.slug)||"";let _isIt=_cur==="it"||_cur.startsWith("it/");let _isEn=_cur==="en"||_cur.startsWith("en/");let _ns=u.slug||u.data?.slug||u.slugSegment||"";if(_isIt&&(_ns==="en"||_ns.startsWith("en/")||u.slugSegment==="en"))return;if(_isEn&&(_ns==="it"||_ns.startsWith("it/")||u.slugSegment==="it"))return;`,
    },
  ])
}

// 3. Recent Notes: filter pages by current page language
const recentNotesFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/recent-notes/dist/index.js"),
  path.join(process.cwd(), "node_modules/@quartz-community/recent-notes/dist/components/index.js"),
]
for (const file of recentNotesFiles) {
  patchFile(file, [
    {
      name: "recent-notes-lang-filter",
      search:
        /const pages = filterListedPages\(allFiles\)\.filter\(\((?:p2|p)\) => !opts\.hideTagPages \|\| !isTagPageSlug\((?:p2|p)\.slug\)\)\.filter\(\((?:p2|p)\) => !opts\.hideFolderPages \|\| !isFolderPageSlug\((?:p2|p)\.slug\)\)\.filter\(opts\.filter\)\.sort\(opts\.sort\);/,
      replace: `const _isIt = fileData.slug?.startsWith("it/") || fileData.slug === "it"; const _isEn = fileData.slug?.startsWith("en/") || fileData.slug === "en"; const pages = filterListedPages(allFiles).filter((p) => !opts.hideTagPages || !isTagPageSlug(p.slug)).filter((p) => !opts.hideFolderPages || !isFolderPageSlug(p.slug)).filter((p) => { if (_isIt) return p.slug?.startsWith("it/") || p.slug === "it"; if (_isEn) return p.slug?.startsWith("en/") || p.slug === "en"; return true; }).filter(opts.filter).sort(opts.sort);`,
    },
  ])
}

// 4. Backlinks: filter backlink sources by current slug language
const backlinksFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/backlinks/dist/index.js"),
  path.join(process.cwd(), "node_modules/@quartz-community/backlinks/dist/components/index.js"),
]
for (const file of backlinksFiles) {
  patchFile(file, [
    {
      name: "backlinks-lang-filter",
      search:
        /function selectBacklinkSources\(allFiles, currentSlug\) \{\s*return allFiles\.filter\(\(file\) => file\.unlisted !== true && file\.links\?\.includes\(currentSlug\)\);\s*\}/,
      replace: `function selectBacklinkSources(allFiles, currentSlug) { const _isIt = currentSlug.startsWith("it/") || currentSlug === "it"; const _isEn = currentSlug.startsWith("en/") || currentSlug === "en"; return allFiles.filter((file) => { if (file.unlisted === true) return false; if (_isIt && !file.slug?.startsWith("it/") && file.slug !== "it") return false; if (_isEn && !file.slug?.startsWith("en/") && file.slug !== "en") return false; return file.links?.includes(currentSlug); }); }`,
    },
  ])
}

// 5. Search: filter search results by current page language
const searchFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/search/dist/index.js"),
  path.join(process.cwd(), "node_modules/@quartz-community/search/dist/components/index.js"),
]
for (const file of searchFiles) {
  patchFile(file, [
    {
      name: "search-lang-filter",
      search: `R=async E=>{if(he(c),E.length===0){let A=document.createElement("a");A.className="result-card suggestion-item mod-complex no-match";`,
      replace: `R=async E=>{let _cur=(typeof document!=="undefined"&&document.body?.dataset?.slug)||"";let _isIt=_cur.startsWith("it/")||_cur==="it";let _isEn=_cur.startsWith("en/")||_cur==="en";if(_isIt)E=E.filter(x=>!x.slug?.startsWith("en/")&&x.slug!=="en");if(_isEn)E=E.filter(x=>!x.slug?.startsWith("it/")&&x.slug!=="it");if(he(c),E.length===0){let A=document.createElement("a");A.className="result-card suggestion-item mod-complex no-match";`,
    },
  ])
}

// 6. CreatedModifiedDate: automatically resolve first git commit date for created & published
const dateFiles = [
  path.join(process.cwd(), "node_modules/@quartz-community/created-modified-date/dist/index.js"),
]
for (const file of dateFiles) {
  patchFile(file, [
    {
      name: "git-first-commit-date",
      search: `modified = parseDate(
                    fp,
                    await git.repo.getFileLatestModifiedDateAsync(
                      gitRelativePath(git.workdir, realFp)
                    )
                  );`,
      replace: `modified = parseDate(
                    fp,
                    await git.repo.getFileLatestModifiedDateAsync(
                      gitRelativePath(git.workdir, realFp)
                    )
                  );
                  try {
                    const { execSync } = await import("child_process");
                    const gitOut = execSync(\`git log --follow --format="%ct %s" -- "\${fullFp}"\`, { encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] });
                    const gitLines = gitOut.trim().split("\\n").filter(Boolean);
                    if (gitLines.length > 0) {
                      let firstTs = parseInt(gitLines[gitLines.length - 1].split(" ")[0], 10);
                      if (fullFp.endsWith("index.md")) {
                        const c2026 = gitLines.filter(l => parseInt(l.split(" ")[0], 10) >= 1767225600);
                        if (c2026.length > 0) firstTs = parseInt(c2026[c2026.length - 1].split(" ")[0], 10);
                      }
                      if (!isNaN(firstTs)) {
                        const firstDate = new Date(firstTs * 1000);
                        created ??= firstDate;
                        published ??= firstDate;
                      }
                    }
                  } catch {}`,
    },
  ])
}
