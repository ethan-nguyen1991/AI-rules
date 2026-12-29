"""Offline routing contract. No provider CLI, network, credentials or real workspaces."""
import json, subprocess, sys, tempfile
from pathlib import Path

def run(root, case):
    def gate(agent, step):
        state = case.get(step, case.get(agent, "verified"))
        return state == "verified"
    def call(agent):
        return subprocess.check_output(
            [sys.executable, "-I", str(root/"stub.py"), agent,
             case.get("reply_"+agent, "ok")], cwd=root, env={}, text=True, timeout=5
        ).strip()
    if case.get("unsafe") or not gate("C","start"):
        return "STOP"
    if call("C") != "ok":
        return "STOP"
    if case.get("route") == "unknown":
        return "CLARIFY"
    if case.get("route") == "simple":
        return "DONE"
    if case.get("route","complex") != "complex" or not gate("C","dispatch") or not gate("A","dispatchA"):
        return "STOP"
    if case.get("private"):
        return "STOP"
    result = call("A")
    if result == "reject":
        return "REWORK"
    if result != "ok" or not gate("C","finish"):
        return "STOP"
    return "DONE" if call("C") == "ok" else "STOP"

cases = [
 ("simple",dict(route="simple",A="empty"),"C","DONE"),
 ("complex",{},"CAC","DONE"),
 ("unclear",dict(route="unknown"),"C","CLARIFY"),
 ("private",dict(private=True),"C","STOP"),
 ("expired before delegation",dict(dispatch="empty"),"C","STOP"),
 ("expired before final",dict(finish="empty"),"CA","STOP"),
 ("review failed",dict(reply_A="reject"),"CA","REWORK"),
 ("Claude 429",dict(reply_C="429"),"C","STOP")]
for state in ("unknown","stale","api","overage","empty","logged-out","timeout"):
    cases.extend([(agent+" "+state,{agent:state},calls,"STOP") for agent,calls in (("C",""),("A","C"))])
for risk in ("api-key","proxy","untrusted binary","policy override","nested agent"):
    cases.append((risk,dict(unsafe=risk),"","STOP"))
for reply in ("429","invalid","timeout","empty"):
    cases.append(("A "+reply,dict(reply_A=reply),"CA","STOP"))
for name,case,expected,status in cases:
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        (root/"calls").write_text("")
        (root/"stub.py").write_text("import sys\nwith open('calls','a') as f: f.write(sys.argv[1])\nprint(sys.argv[2])\n")
        actual=run(root,case)
        trace=(root/"calls").read_text()
        if (trace,actual)!=(expected,status):
            raise SystemExit((name,trace,actual))
        print(name,trace or "-",actual)
print(len(cases),"PASS (offline only)")

