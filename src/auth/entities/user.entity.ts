import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

import { Task } from "src/tasks/entities/task.entity";

@Entity('users')
export class User {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('varchar')
    name: string;

    @Column('varchar', {
        unique: true,
    })
    email: string;

    @Column('varchar')
    password: string;

    @OneToMany(
        () => Task,
        ( task ) => task.user,
    )
    tasks: Task[];
}
