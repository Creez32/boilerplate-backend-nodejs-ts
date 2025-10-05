import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from "sequelize-typescript";
import { User } from "./user.model";
import { Comment } from "./comment.model";
import { CreationOptional, InferAttributes, InferCreationAttributes } from "sequelize";

@Table({ tableName: "posts", timestamps: true })
export class Post extends Model<InferAttributes<Post>, InferCreationAttributes<Post>> {
    @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
    declare id: CreationOptional<number>;

    @Column({ type: DataType.STRING, allowNull: false })
    declare title: string;

    @Column({ type: DataType.TEXT })
    declare content: string;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER })
    declare userId: number;

    @BelongsTo(() => User)
    declare user?: CreationOptional<User>;

    @HasMany(() => Comment)
    declare comments?: CreationOptional<Comment[]>;
}
