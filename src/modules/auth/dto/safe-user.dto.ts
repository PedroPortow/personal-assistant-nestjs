import { User } from 'src/modules/user/user.schema'
import { Types } from 'mongoose'

export class SafeUserDto {
  _id: Types.ObjectId
  email: string
  name: string
  createdAt: Date
  updatedAt: Date

  constructor(user: User) {
    this._id = user._id
    this.email = user.email
    this.name = user.name
    this.createdAt = user.createdAt
    this.updatedAt = user.updatedAt
  }
}
