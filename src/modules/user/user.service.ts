import { Model, Types } from 'mongoose'
import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { User, UserDocument } from './user.schema'
import { CreateUserDto, UpdateUserDto } from './dto'

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async onModuleInit(): Promise<void> {
    /** @todo: bã pq q tá precisando disso */
    if (process.env.NODE_ENV !== 'production') {
      await this.userModel.syncIndexes()
    }
  }

  async create(createUserDto: CreateUserDto): Promise<UserDocument> {
    console.log(`Creating user: ${JSON.stringify(createUserDto)}`)
    const doc = {
      _id: new Types.ObjectId(),
      ...createUserDto
    }
    const createdUser = new this.userModel(doc)

    console.log(`Created user: ${JSON.stringify(createdUser)}`)

    return createdUser.save()
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec()
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec()

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return await this.userModel.findOne({ email }).exec()
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec()

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async delete(id: string): Promise<User> {
    const user = await this.userModel.findByIdAndDelete(id).exec()

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }
}
