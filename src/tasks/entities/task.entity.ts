import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

import { User } from "src/auth/entities/user.entity";

@Entity('tasks')
export class Task {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column('varchar')
    title: string;

    @Column('varchar')
    description: string;

    @Column('boolean', {
        default: false,
    })
    completed: boolean;

    @ManyToOne(
        () => User,
        ( user ) => user.tasks,
        { eager: true }
    )
    user: User;
}
