# Mini Discussion

## Overview

We will building mini discussion pages which supports trees structure of replies. This system is almost same with social media, however has different fields due to our concept is about general discussion and not social media as spesific.

## Demo

Visit this like to demo: https://mini-discussion-web-production.apps-fathisiddiqi.workers.dev/

## Objective

**Goals:**

- Create authentication system
- Create discussion pages that support tree-schema replies

**Non-functional:**

- Security: Authentication
- Performance:
  - Get Discussion ≤ 100ms
  - Create Discussion ≤ 100ms

**Scope/Limitation:**

- Allow public user to get all discussion and it’s tree
- Allow authenticated user to create/update/delete their posts

## Architecture

**Serverless Architecture**

We will use serverless architecture to deploy our app. The reason why use this technology due to our app is small and don’t need big any dependencies to setup server at first. Besides that, we can ease to manage and maintain the server at minimal cost and people. Technically, our app is not designed for realtime, but possibility to receive many request at first e.g get all discussions, and its replies will happen and as growth the app we don’t care about managing infrastructure.

The first we should choose is the platform of deployment, we could choose cloudflare workers as our serverless server as the backend, the frontend we can choose for the cloudflare pages, then for the db we could choose d1 database as SQL-lite supported schema.

![infra](./infra.png)

**Tree structure replies**

we could say that the replies in our app should support parent child, the common strategy for implementing this is using parent_id as foreign key on the db. Thus, each reply should has parent id, if parent id is null, the reply is a root.

![Screenshot 2025-11-15 at 14.31.13.png](./tree-design.png)

## Database Design

As we said before, we will use SQLite for the database. That means we will use a relational database. Here is the design of our database

![Screenshot 2025-11-16 at 08.49.07.png](./db-design.png)

## API Design

### Auth

**Login**

`POST /api/v1/auth/login`

```csharp
Payload
{
	username: string|required
	password: string|required
}

Response
{
	token: string
}
```

**Register**

`POST /api/v1/auth/register`

```csharp
Payload
{
	username: string|required
	password: string|min(8)|required
}

Response
{
	token: string
}
```

### Discussion

**Create Discussion**

`POST /api/v1/discussions`

```csharp
Header
Authorization: Bearer <token>

Payload
{
	content: string|required
}

Response
{
	id: number
	content: string
	createdBy: {
		id: number
		name: string
		username: string
	}
	createdAt: string
	updatedAt: string
}
```

**Get List Discussion**

`GET /api/v1/discussions`

```csharp
Response
[
	{
		id: number
		content: string
		createdBy: {
			id: number
			name: string
			username: string
		}
		createdAt: string
		updatedAt: string
	}
]
```

### Reply

**Create Reply**

`POST /api/v1/discussions/:id/replies`

```csharp
Header
Authorization: Bearer <token>

Params
discussionId: number|required

Payload
{
	parentId: number|required
	message: string|required
}

Response
{
	id: number
	content: string
	discussion: {
		id: number
		content: string
		createdBy: {
			id: number
			name: string
			username: string
		}
		createdAt: string
		updatedAt: string
	}
	parent: {
		id: number
		message: string
		createdBy: {
			id: number
			name: string
			username: string
		}
		createdAt: string
		updatedAt: string
	}
	replies: [
		{
			id: number
			message: string
			createdBy: {
				id: number
				name: string
				username: string
			}
			createdAt: string
			updatedAt: string
		}
	]
	createdBy: {
		id: number
		name: string
		username: string
	}
	createdAt: string
	updatedAt: string
}
```

**Get Replies of Discussion**

`GET /api/v1/discussions/:id/replies`

```csharp
Response
[
	{
		id: number
		content: string
		discussion: {
			id: number
			content: string
			createdBy: {
				id: number
				name: string
				username: string
			}
			createdAt: string
			updatedAt: string
		}
		parent: {
			id: number
			message: string
			createdBy: {
				id: number
				name: string
				username: string
			}
			createdAt: string
			updatedAt: string
		}
		replies: [
			{
				id: number
				message: string
				createdBy: {
					id: number
					name: string
					username: string
				}
				createdAt: string
				updatedAt: string
			}
		]
		createdBy: {
			id: number
			name: string
			username: string
		}
		createdAt: string
		updatedAt: string
	}
]
```

## Pages & UI

### Discussion

- Create Discussion: Should have a text area and submit button for creating new discussion threads. Note: the submit button can be accessed if user authenticated.
- List of Discussion: Should have a list of discussion threads as root node, the list should contains user name, avatar, date of created, content, and reply button. Note: the reply button can be accessed if user authenticated.
- Treeview of Replies: Should have a treeview for show replies of the threads, the precedence should be follow as it parent.

### Authentication

- Register: should have a form for register at least username and password,
- Login: should have a form for login at least username and password
- Logout Button: Logout button should be shown as it user authenticated successfuly.
