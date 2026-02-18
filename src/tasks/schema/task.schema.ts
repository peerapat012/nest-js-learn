import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema({ collection: 'tasks', timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ enum: ['low', 'medium', 'high'], default: 'low' })
  priority: string;

  @Prop({ enum: ['todo', 'inprogress', 'done'], default: 'todo' })
  status: string;

  @Prop({ default: false })
  isCompleted: boolean;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
