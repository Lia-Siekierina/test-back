import { isValidObjectId } from 'mongoose';
import { User } from '../models/user.js';
import { Article } from '../models/article.js';

const getPaging = (query, defaultPerPage) => {
  const page = Math.max(parseInt(query.page) || 1, 1);
  const perPage = Math.min(
    Math.max(parseInt(query.perPage) || defaultPerPage, 1),
    50,
  );
  return { page, perPage, skip: (page - 1) * perPage };
};

// список авторів (для AuthorsList)
export const getUsers = async (req, res) => {
  const { page, perPage, skip } = getPaging(req.query, 12);
  const [users, total] = await Promise.all([
    User.find()
      .select('name avatarUrl')
      .sort({ _id: 1 })
      .skip(skip)
      .limit(perPage),
    User.countDocuments(),
  ]);
  res.json({ users, total, page, perPage });
};

// один автор + його статті (пункт із ТЗ)
export const getUserById = async (req, res) => {
  const { userId } = req.params;
  const user = isValidObjectId(userId)
    ? await User.findById(userId).select('name avatarUrl articlesAmount')
    : null;
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { page, perPage, skip } = getPaging(req.query, 6);
  const filter = { ownerId: userId };
  const [articles, total] = await Promise.all([
    Article.find(filter)
      .sort({ date: -1, _id: -1 })
      .skip(skip)
      .limit(perPage),
    Article.countDocuments(filter),
  ]);
  res.json({ user, articles, total, page, perPage });
};
