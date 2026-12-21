"""Keep question IDs and correct slots stable for existing progress."""
def refine(C, Q):
    learning = ("Social learning theory", "Поведение перенимают, наблюдая за другими.")
    attachment = ("Attachment theory", "Надёжная связь со взрослым даёт ребёнку чувство безопасности.")
    development = ("Cognitive development theory", "Пиаже описывал, как с возрастом меняется мышление.")
    cultivation = ("Cultivation theory", "Повторяющиеся образы в медиа меняют представление о мире.")
    groups = {
        "Attachment theory": [attachment, learning, development],
        "Social learning": [learning, attachment, development],
        "Cultivation theory": [cultivation, learning, ("Agenda-setting theory", "Медиа влияют на то, какие темы кажутся важными.")],
        "Linguistic relativity": [("Linguistic relativity", "Язык влияет на привычки мышления."), ("Linguistic determinism", "Сильный тезис о том, что язык задаёт границы мысли."), ("Linguistic universalism", "Акцент на том, что объединяет языки и мышление людей.")],
        "Neorealism": [("Neorealism", "В центре распределение сил в системе."), ("Classical realism", "Борьбу за власть связывают с природой человека."), ("Social constructivism", "В центре нормы и идентичности.")],
        "Weber's multidimensional approach": [("Max Weber", "Различает класс, статус и власть."), ("Karl Marx", "В центре отношения к средствам производства."), ("Émile Durkheim", "Изучал солидарность и разделение труда.")],
    }
    for c,m in C.items():
        name=m["n"]
        if name not in groups:
            continue
        for i in "01":
            q=Q[c+i]
            if name=="Cultivation theory":
                q["s"]=q["s"].replace("Whose approach fits?", "Which theory explains this?")
            if name=="Weber's multidimensional approach" and not q["s"].startswith(("Who ", "Whose ")):
                continue
            options=groups[name].copy()
            options.insert(q["x"],options.pop(0))
            q["o"]=options

