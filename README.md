**Работаем по модели git workflow**

Для каждой задачи создаём отдельную ветку. В названии ветки указывем фамилию исполнителя и суть изменений. К примеру:
- feature/makhonin_CreateProject

То есть __feature/[last name]\_[Description]__

Все задачи находятся во вкладке [Issues](https://gitlab.com/limited-liability-company-miras/traderdiary/frontend/-/boards/3661079).

При работе опирайтесь на уже созданную архитектуру и кодовую базу.
__Типы прописывать обязательно!__
При работе с типами избегать any и never (указывать конкретные типы, или generic). Для const типы можно не указывать. **Следить за отступами и пробелами!**

**Обязательно для каждого компонента создаём stories.**

После выполнения задачи заливаем ветку на удалённый репозиторий и создаём Merge Request в **main**. Назначаем на @ilya-makhonin

**Гайд по запуску проекта:**

Чтобы развернуть проект локально, выполните:
1. git clone https://gitlab.com/limited-liability-company-miras/traderdiary/frontend.git
2. cd frontend
3. yarn (или npm i)

После этого либо npm run story, либо:
1. npm run tsc (либо npm run tsc:w для отслеживания изменений)
2. npm start

**Пример .env**
```
HOST='host'
PORT='port'
ENV=production
```

ENV может быть равно production, development, или testing. Если данное поле не указано то выставляется значение development.

Ссылка на макеты: https://www.figma.com/file/YxamfGBAVf2mD7Z8IWbAIG/%D0%94%D0%BD%D0%B5%D0%B2%D0%BD%D0%B8%D0%BA-%D1%82%D1%80%D0%B5%D0%B9%D0%B4%D0%B5%D1%80%D0%B0?node-id=50%3A1805
