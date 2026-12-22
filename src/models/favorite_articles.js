import { Schema, model } from "mongoose";


const favoriteArticleSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    articleId: {
        type: Schema.Types.ObjectId,
        ref: "Article",
        required: true,
    },
},
    { timestamps: true, versionKey: false }
)

favoriteArticleSchema.index({ userId: 1, articleId: 1 }, { unique: true });

export const FavoriteArticle = model('FavoriteArticle',favoriteArticleSchema,'favorite_articles');