import { Schema, model } from 'mongoose';

const articleSchema = new Schema(
  {
    img: String,
    title: { type: String, required: true },
    article: { type: String, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category' },
    rate: { type: Number, default: 0 },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User' },
    date: String,
  },
  { versionKey: false },
);

export const Article = model('Article', articleSchema);
