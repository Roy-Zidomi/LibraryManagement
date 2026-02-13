const db = require('../backend/models');

const seedBooks = async () => {
    try {
        await db.sequelize.sync();

        // Use findOrCreate to avoid FK constraint issues with existing data

        const books = [
            {
                title: "Clean Code",
                author: "Robert C. Martin",
                stock: 5,
                categoryId: 2,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436202607i/3735293.jpg"
            },
            {
                title: "The Pragmatic Programmer",
                author: "Andrew Hunt",
                stock: 3,
                categoryId: 2,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1401432508i/4099.jpg"
            },
            {
                title: "Harry Potter and the Sorcerer's Stone",
                author: "J.K. Rowling",
                stock: 10,
                categoryId: 1,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1474154022i/3.jpg"
            },
            {
                title: "The Hobbit",
                author: "J.R.R. Tolkien",
                stock: 7,
                categoryId: 1,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1546071216i/5907.jpg"
            },
            {
                title: "Introduction to Algorithms",
                author: "Thomas H. Cormen",
                stock: 2,
                categoryId: 3,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387741681i/108986.jpg"
            },
            {
                title: "Atomic Habits",
                author: "James Clear",
                stock: 8,
                categoryId: 2,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg"
            },
            {
                title: "Sapiens: A Brief History of Humankind",
                author: "Yuval Noah Harari",
                stock: 6,
                categoryId: 2,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1595674533i/23692271.jpg"
            },
            {
                title: "Project Hail Mary",
                author: "Andy Weir",
                stock: 4,
                categoryId: 1,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1597695864i/54493401.jpg"
            },
            {
                title: "Thinking, Fast and Slow",
                author: "Daniel Kahneman",
                stock: 5,
                categoryId: 3,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1317793965i/11468377.jpg"
            },
            {
                title: "The Art of War",
                author: "Sun Tzu",
                stock: 3,
                categoryId: 2,
                image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453417993i/10534.jpg"
            }
        ];

        let created = 0;
        let updated = 0;
        for (const book of books) {
            const [record, wasCreated] = await db.Book.findOrCreate({
                where: { title: book.title },
                defaults: book
            });
            if (!wasCreated) {
                await record.update({ image: book.image });
                updated++;
            } else {
                created++;
            }
        }

        console.log(`Seeding complete! Created: ${created}, Updated: ${updated}`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding books:', error);
        process.exit(1);
    }
};

seedBooks();
