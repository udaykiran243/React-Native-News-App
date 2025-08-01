import { faker } from "@faker-js/faker";

const generateFakeNews = (limit :number) => {
    const newsList = [];
    for (let i=0; i < limit; i++) {

        const title = faker.lorem.words(faker.datatype.number({ min: 3, max: 5 }));
        const content = faker.lorem.paragraph();
        const date = faker.date.past();
        const id = faker.datatype.uuid();
        const image = faker.image.imageUrl(200,100);
        const author = faker.name.fullName();

        newsList.push({ title, content, date, author, id, image });
    }
    return newsList
};

export default generateFakeNews;