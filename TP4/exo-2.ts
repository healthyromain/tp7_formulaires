type User = {
    mail: string;
    password: string;
    birthDate?: Date;
};

type RegisteredUser = User & {
    id: number;
    registeredAt: Date;
};

const user: User = {
    mail: "romain@test.com",
    password: "secure1",
    birthDate: new Date(1995, 4, 15)
};

const registeredUser: RegisteredUser = {
    ...user,
    id: 1,
    registeredAt: new Date()
};

interface Animal {
    name: string;
}

interface Animal {
    movements: ("walk" | "crawl" | "fly" | "swim")[];
}

const duck: Animal = {
    name: "Duck",
    movements: ["walk", "swim", "fly"]
};

const panda: Animal = {
    name: "Panda",
    movements: ["walk"]
};

type Todo = {
    id: number;
    createdAt: Date;
    title: string;
    completed: boolean;
    dueDate?: Date;
    metadata?: Record<string, string | number | boolean>;
};

const todo: Todo = {
	id: 1,
	createdAt: new Date('2024-10-18'),
	title: "Finir le TP",
	completed: false,
    metadata: {
        difficulty: 100,
        author: "Sasha Touille", 
    }
};

type CreationTodoData = Omit<Todo, "id" | "createdAt">;

const creationData: CreationTodoData = {
	title: "Ma tâche",
    completed: false,
    dueDate: new Date(),
};

type MutationTodoData = Partial<Omit<Todo, "createdAt">>;

const mutationData: MutationTodoData = {
	id: 23,
	completed: true,
};

interface ApiResponse {
    success: boolean;
}

interface ApiSuccessResponse extends ApiResponse {
    success: true;
    body:object;
}

interface ApiErrorResponse extends ApiResponse {
    success: false;
    error: string;
}

async function callApi(): Promise<ApiSuccessResponse | ApiErrorResponse> {
    const shouldFail = Math.round(Math.random() * 10) % 2 === 0;

    if (shouldFail) {
        return Promise.resolve({ success: false, error: "Mon erreur" });
    } else {
        return Promise.resolve({ success: true, body: { title: "Mon titre" } });
    }
}

(async () => {
    const response = await callApi();
    if (!response.success) {
        console.error(response.error);
    } else {
        console.log(response.body);
    }
})();

