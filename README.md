**Работаем по модели git workflow**

Для каждой задачи создаём отдельную ветку. В названии ветки указывем фамилию исполнителя, номер задачи и суть изменений. К примеру:
- feature/makhonin_0_CreateProject

То есть __feature/[last name]\_[issue]\_[Description]__

Все задачи находятся во вкладке [Issues](https://gitlab.com/sprinklerbsgmelio/frontend/-/issues).

При работе опирайтесь на уже созданную архитектуру и кодовую базу. __Типы прописывать обязательно!__ При работе с типами избегать any и never (указывать конкретные типы, или generic). 

**Обязательно для каждого компонента создаём stories** в папке с компонентом!

После выполнения задачи заливаем ветку на удалённый репозиторий и создаём Merge Request в **main**. Назначаем на меня @ilya-makhonin

Гайд по запуску проекта в папке docs

Пример .env
```
MAP_KEY='key'
HOST='host'
ENV=production
```
ENV может быть равно production, или development, или testing. Если данное поле не указано то выставляется значение production

https://www.figma.com/file/YxamfGBAVf2mD7Z8IWbAIG/%D0%94%D0%BD%D0%B5%D0%B2%D0%BD%D0%B8%D0%BA-%D1%82%D1%80%D0%B5%D0%B9%D0%B4%D0%B5%D1%80%D0%B0?node-id=50%3A1805
