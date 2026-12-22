import { User } from "../models/user.js";
import { Article } from "../models/article.js";

export const getAllUsers = async ({ page, perPage }) => {
  const skip = (page - 1) * perPage;
  const [totalItems, authors] = await Promise.all([
    User.countDocuments(),
    User.find()
    .select('username avatar')
    .sort({ username: 1 })
    .skip(skip)
    .limit(perPage),
  ]);
  const totalPages = Math.ceil(totalItems / perPage);
  
  return { 
    page,
    perPage,
    totalItems,
     authors, 
     totalPages };
};

//get authors
export const getUserById = async ({ userId, page, perPage }) => {
    const skip = (page - 1) * perPage;
     
    const [author, totalItems, articles] = await Promise.all([
      User.findById(userId).select('username avatar'),
      Article.countDocuments({ author: userId,
        status: 'published'
      }),
      Article.find({ author: userId,
        status: 'published'
      })
      .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
    ]);
    const totalPages = Math.ceil(totalItems / perPage);
    
    return { 
      page,
      perPage,
      totalItems,
      author,
      articles,
      totalPages
    };
  };
