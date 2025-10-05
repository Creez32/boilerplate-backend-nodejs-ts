import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from "sequelize-typescript";
import { User } from "./user.model";
import { Post } from "./post.model";
import { CreationOptional, InferAttributes, InferCreationAttributes } from "sequelize";

@Table({ tableName: "comments", timestamps: true })
export class Comment extends Model<InferAttributes<Comment>, InferCreationAttributes<Comment>> {
    @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
    declare id: CreationOptional<number>;

    @Column({ type: DataType.TEXT, allowNull: false })
    declare text: string;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER })
    declare userId: number;

    @BelongsTo(() => User)
    declare user?: CreationOptional<User>;

    @ForeignKey(() => Post)
    @Column({ type: DataType.INTEGER })
    declare postId: number;

    @BelongsTo(() => Post)
    declare post?: CreationOptional<Post>;
}
