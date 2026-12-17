import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Завантажує JSON-файли з папки data у твою базу. Нічого не видаляє.
import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGO_URL);
const { EJSON } = mongoose.mongo.BSON;

for (const name of ['users', 'articles', 'categories']) {
  const url = new URL(`../data/${name}.json`, import.meta.url);
  const docs = EJSON.parse(await readFile(url, 'utf8'));
  await mongoose.connection.collection(name).bulkWrite(
    docs.map((doc) => ({
      replaceOne: { filter: { _id: doc._id }, replacement: doc, upsert: true },
    })),
  );
  console.log(`${name}: ${docs.length}`);
}

await mongoose.disconnect();
