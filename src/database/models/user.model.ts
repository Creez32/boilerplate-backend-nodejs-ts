import { Table, Column, Model, DataType, HasMany } from "sequelize-typescript";
import { Post } from "./post.model";
import { Comment } from "./comment.model";
import { CreationOptional, InferAttributes, InferCreationAttributes } from "sequelize";

@Table({ tableName: "users", timestamps: true })
export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare password: string;

  @HasMany(() => Post)
  declare posts?: CreationOptional<Post[]>;

  @HasMany(() => Comment)
  declare comments?: CreationOptional<Comment[]>;
}
