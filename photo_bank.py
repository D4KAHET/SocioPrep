from copy import deepcopy
from pathlib import Path


def add_photos(Q, C):
    for line in Path("photos.txt").read_text(encoding="utf-8-sig").splitlines():
        if not line.strip():
            continue
        head, *parts = line.split("|")
        if head[0].isdigit() and not parts:
            v, n, photo = map(int, head.split())
            continue
        key = f"p{v}-{n}"
        assert key not in Q
        if head.startswith(("p", "z")):
            m = deepcopy(Q[head])
            if parts:
                m["s"], = parts
                m.pop("ru", None)
            if key == "p2-16":
                m["o"][2], m["o"][3] = m["o"][3], m["o"][2]
                m["x"] = 3
                m.pop("ru", None)
            m.setdefault("reason", m["o"][m["x"]][1])
        else:
            c, ans = head.split()
            s, *choices, reason = parts
            assert len(choices) == 4 and all(parts), key
            m = dict(c=c, s=s, o=[[a, ""] for a in choices], x="ABCD".index(ans[0]),
                     k=C[c]["k"], p=C[c]["p"], labels=list("ABCD"),
                     uncertain="?" in ans or key == "p4-36", reason=reason)
        m.update(photo=photo, variant=v, number=n, d=f"Вариант {v} · №{n} · Фото {photo}")
        if v>=11:
            m["d"]=f"PDF · Вариант {v-10} · №{n}"
        elif v==4 and n>=39:
            m["d"]=f"Вариант 4 · №{n} · обрезанный снимок, текст восстановлен"
        Q[key] = m
        n += 1
    assert sum(bool(m.get("photo")) for m in Q.values()) == 147
