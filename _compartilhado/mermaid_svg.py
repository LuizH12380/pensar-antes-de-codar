"""Render a Mermaid file to SVG through the local mcp-mermaid server. Usage: mermaid_svg.py in.mmd out.svg"""
import json, subprocess, sys, os
src, out = sys.argv[1], sys.argv[2]
srv = os.path.expanduser("~/OpenBot/Agents/agent-d43ba9a0-8ff4-46c8-8d77-8dcf50837b0b/mcp/tools/node_modules/mcp-mermaid/build/index.js")
p = subprocess.Popen(["node", srv], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
def send(m): p.stdin.write(json.dumps(m) + "\n"); p.stdin.flush()
send({"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"r","version":"1"}}})
p.stdout.readline()
send({"jsonrpc":"2.0","method":"notifications/initialized"})
send({"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"generate_mermaid_diagram","arguments":{"mermaid":open(src).read(),"outputType":"svg","theme":"base"}}})
while True:
    line = p.stdout.readline()
    if not line: sys.exit("no response")
    m = json.loads(line)
    if m.get("id") == 2: break
p.kill()
if m.get("result", {}).get("isError") or "error" in m: sys.exit(str(m)[:500])
open(out, "w").write(m["result"]["content"][0]["text"]); print("ok", out)
