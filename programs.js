window.PROGRAMS = [
  {
    id: 1,
    title: "PART A - 1: LIBRARY MENU",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Book
{
    int Book_ID;
    char Title[100];
    char Author[100];
    float Price;
    int Availability;
};

struct Book *books = NULL;
int N = 0;

void create()
{
    int newBooks, i;
    printf("\nEnter number of books to add: ");
    scanf("%d", &newBooks);
    if (newBooks <= 0)
    {
        printf("Invalid number of books!\n");
        return;
    }
    books = (struct Book *)realloc(books, (N + newBooks) * sizeof(struct Book));
    if (books == NULL)
    {
        printf("Memory allocation failed!\n");
        exit(1);
    }
    printf("\nEnter details of %d books:\n", newBooks);
    for (i = N; i < N + newBooks; i++)
    {
        printf("\nBook %d\n", i + 1);
        printf("Enter Book ID: ");
        scanf("%d", &books[i].Book_ID);
        printf("Enter Title: ");
        scanf("%[^\n]", books[i].Title);
        printf("Enter Author: ");
        scanf("%[^\n]", books[i].Author);
        printf("Enter Price: ");
        scanf("%f", &books[i].Price);
        books[i].Availability = 1;
    }
    N = N + newBooks;
    printf("\nBook records added successfully!\n");
}

void display()
{
    int i;
    if (N == 0)
    {
        printf("\nNo book records available!\n");
        return;
    }
    printf("\n------ BOOK RECORDS ------\n");
    for (i = 0; i < N; i++)
    {
        printf("\nBook ID: %d", books[i].Book_ID);
        printf("\nTitle: %s", books[i].Title);
        printf("\nAuthor: %s", books[i].Author);
        printf("\nPrice: %.2f", books[i].Price);
        if (books[i].Availability == 1)
            printf("\nAvailability: Available\n");
        else
            printf("\nAvailability: Issued\n");
    }
}

void search()
{
    int id, i, found = 0;
    if (N == 0)
    {
        printf("\nNo book records available!\n");
        return;
    }
    printf("\nEnter Book ID to search: ");
    scanf("%d", &id);
    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            printf("\nBook Found!\n");
            printf("Book ID: %d\n", books[i].Book_ID);
            printf("Title: %s\n", books[i].Title);
            printf("Author: %s\n", books[i].Author);
            printf("Price: %.2f\n", books[i].Price);
            if (books[i].Availability == 1)
                printf("Availability: Available\n");
            else
                printf("Availability: Issued\n");
            found = 1;
            break;
        }
    }
    if (!found)
        printf("\nBook not found!\n");
}

void issueBook()
{
    int id, i, found = 0;
    if (N == 0)
    {
        printf("\nNo book records available!\n");
        return;
    }
    printf("\nEnter Book ID to issue: ");
    scanf("%d", &id);
    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            found = 1;
            if (books[i].Availability == 1)
            {
                books[i].Availability = 0;
                printf("Book issued successfully!\n");
            }
            else
            {
                printf("Book is already issued!\n");
            }
            break;
        }
    }
    if (!found)
        printf("Book not found!\n");
}

void returnBook()
{
    int id, i, found = 0;
    if (N == 0)
    {
        printf("\nNo book records available!\n");
        return;
    }
    printf("\nEnter Book ID to return: ");
    scanf("%d", &id);
    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            found = 1;
            if (books[i].Availability == 0)
            {
                books[i].Availability = 1;
                printf("Book returned successfully!\n");
            }
            else
            {
                printf("Book was not issued!\n");
            }
            break;
        }
    }
    if (!found)
        printf("Book not found!\n");
}

int main()
{
    int choice;
    do
    {
        printf("\n\n===== LIBRARY MENU =====");
        printf("\n1. Add Book Records");
        printf("\n2. Display All Book Records");
        printf("\n3. Search Book by Book ID");
        printf("\n4. Issue a Book");
        printf("\n5. Return a Book");
        printf("\n6. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            search();
            break;
        case 4:
            issueBook();
            break;
        case 5:
            returnBook();
            break;
        case 6:
            printf("\nExiting program...\n");
            break;
        default:
            printf("\nInvalid choice!\n");
        }
    } while (choice != 6);
    free(books);
    return 0;
}`
  },
  {
    id: 2,
    title: "PART A - 2: SPARSE MATRIX",
    code: String.raw`#include <stdio.h>
#define MAX 50

struct Term
{
    int row;
    int col;
    int value;
};

void readSparse(struct Term a[])
{
    int i, rows, cols, n;
    printf("Enter number of rows and columns: ");
    scanf("%d %d", &rows, &cols);
    printf("Enter number of non-zero elements: ");
    scanf("%d", &n);
    a[0].row = rows;
    a[0].col = cols;
    a[0].value = n;
    printf("Enter row, column and value of each non-zero element:\n");
    for (i = 1; i <= n; i++)
    {
        scanf("%d %d %d", &a[i].row, &a[i].col, &a[i].value);
    }
}

void displayMatrix(struct Term a[])
{
    int i, j, k = 1;
    printf("\n");
    for (i = 0; i < a[0].row; i++)
    {
        for (j = 0; j < a[0].col; j++)
        {
            if (k <= a[0].value && a[k].row == i && a[k].col == j)
            {
                printf("%d\t", a[k].value);
                k++;
            }
            else
            {
                printf("0\t");
            }
        }
        printf("\n");
    }
}

void displaySparse(struct Term a[])
{
    int i;
    printf("\nRow\tColumn\tValue\n");
    for (i = 0; i <= a[0].value; i++)
    {
        printf("%d\t%d\t%d\n", a[i].row, a[i].col, a[i].value);
    }
}

void transpose(struct Term a[], struct Term t[])
{
    int i, j, k = 1;
    t[0].row = a[0].col;
    t[0].col = a[0].row;
    t[0].value = a[0].value;
    for (i = 0; i < a[0].col; i++)
    {
        for (j = 1; j <= a[0].value; j++)
        {
            if (a[j].col == i)
            {
                t[k].row = a[j].col;
                t[k].col = a[j].row;
                t[k].value = a[j].value;
                k++;
            }
        }
    }
}

void addSparse(struct Term a[], struct Term b[], struct Term sum[])
{
    int i = 1, j = 1, k = 1;
    int value;
    if (a[0].row != b[0].row || a[0].col != b[0].col)
    {
        printf("\nMatrix addition not possible!\n");
        sum[0].value = 0;
        return;
    }
    sum[0].row = a[0].row;
    sum[0].col = a[0].col;
    while (i <= a[0].value && j <= b[0].value)
    {
        if (a[i].row < b[j].row || (a[i].row == b[j].row && a[i].col < b[j].col))
        {
            sum[k++] = a[i++];
        }
        else if (b[j].row < a[i].row || (a[i].row == b[j].row && b[j].col < a[i].col))
        {
            sum[k++] = b[j++];
        }
        else
        {
            value = a[i].value + b[j].value;
            if (value != 0)
            {
                sum[k].row = a[i].row;
                sum[k].col = a[i].col;
                sum[k].value = value;
                k++;
            }
            i++;
            j++;
        }
    }
    while (i <= a[0].value)
    {
        sum[k++] = a[i++];
    }
    while (j <= b[0].value)
    {
        sum[k++] = b[j++];
    }
    sum[0].value = k - 1;
}

int main()
{
    struct Term A[MAX], B[MAX], Sum[MAX], T[MAX];
    printf("Enter details of Matrix A\n");
    readSparse(A);
    printf("\nMatrix A:");
    displayMatrix(A);
    printf("\nMatrix A in sparse form:");
    displaySparse(A);
    printf("\nEnter details of Matrix B\n");
    readSparse(B);
    printf("\nMatrix B:");
    displayMatrix(B);
    printf("\nMatrix B in sparse form:");
    displaySparse(B);
    addSparse(A, B, Sum);
    if (Sum[0].value != 0)
    {
        printf("\nAddition of A and B:");
        displayMatrix(Sum);
        printf("\nAddition in sparse form:");
        displaySparse(Sum);
    }
    transpose(A, T);
    printf("\nTranspose of Matrix A:");
    displayMatrix(T);
    printf("\nTranspose in sparse form:");
    displaySparse(T);
    return 0;
}`
  },
  {
    id: 3,
    title: "PART A - 3: STACK",
    code: String.raw`#include <stdio.h>
#define MAX 20

int stack[MAX];
int top = -1;

void push()
{
    int item;
    if (top == MAX - 1)
    {
        printf("\nStack Overflow!\n");
        return;
    }
    printf("Enter element to push: ");
    scanf("%d", &item);
    top++;
    stack[top] = item;
    printf("%d pushed into stack.\n", item);
}

void pop()
{
    if (top == -1)
    {
        printf("\nStack Underflow!\n");
        return;
    }
    printf("%d popped from stack.\n", stack[top]);
    top--;
}

void display()
{
    int i;
    if (top == -1)
    {
        printf("\nStack is empty.\n");
        return;
    }
    printf("\nStack elements are:\n");
    for (i = top; i >= 0; i--)
    {
        printf("%d\n", stack[i]);
    }
    printf("Top = %d\n", top);
}

int main()
{
    int choice;
    do
    {
        printf("\n==== STACK MENU =====");
        printf("\n1. Push");
        printf("\n2. Pop");
        printf("\n3. Display Stack");
        printf("\n4. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            push();
            break;
        case 2:
            pop();
            break;
        case 3:
            display();
            break;
        case 4:
            printf("\nExiting program...\n");
            break;
        default:
            printf("\nInvalid choice!\n");
        }
    } while (choice != 4);
    return 0;
}`
  },
  {
    id: 4,
    title: "PART A - 4: PRINTER QUEUE",
    code: String.raw`#include <stdio.h>
#define MAX 20

int queue[MAX];
int front = -1;
int rear = -1;

void addJob()
{
    int job;
    if (rear == MAX - 1)
    {
        printf("\nQueue Overflow! Cannot add more print jobs.\n");
        return;
    }
    printf("Enter Print Job ID: ");
    scanf("%d", &job);
    if (front == -1)
        front = 0;
    rear++;
    queue[rear] = job;
    printf("Print job %d added successfully.\n", job);
}

void processJob()
{
    if (front == -1 || front > rear)
    {
        printf("\nQueue Underflow! No print jobs waiting.\n");
        return;
    }
    printf("Processing Print Job %d...\n", queue[front]);
    front++;
    if (front > rear)
    {
        front = -1;
        rear = -1;
    }
}

void displayCount()
{
    if (front == -1)
    {
        printf("\nNumber of print jobs waiting: 0\n");
    }
    else
    {
        printf("\nNumber of print jobs waiting: %d\n", rear - front + 1);
    }
}

int main()
{
    int choice;
    do
    {
        printf("\n====== PRINTER QUEUE ======");
        printf("\n1. Add Print Job");
        printf("\n2. Process Print Job");
        printf("\n3. Display Number of Waiting Jobs");
        printf("\n4. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            addJob();
            break;
        case 2:
            processJob();
            break;
        case 3:
            displayCount();
            break;
        case 4:
            printf("\nExiting program...\n");
            break;
        default:
            printf("\nInvalid choice!\n");
        }
    } while (choice != 4);
    return 0;
}`
  },
  {
    id: 5,
    title: "PART A - 5: POLYNOMIAL",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

struct node
{
    int coeff, power;
    struct node *next;
};

struct node* create()
{
    struct node *head;
    head = (struct node*)malloc(sizeof(struct node));
    head->next = head;
    return head;
}

void insert(struct node *head, int c, int p)
{
    struct node *newnode, *temp;
    newnode = (struct node*)malloc(sizeof(struct node));
    newnode->coeff = c;
    newnode->power = p;
    temp = head;
    while (temp->next != head)
        temp = temp->next;
    newnode->next = head;
    temp->next = newnode;
}

void read(struct node *head)
{
    int degree, i, c;
    printf("Enter degree: ");
    scanf("%d", &degree);
    for (i = degree; i >= 0; i--)
    {
        printf("Coefficient of x^%d: ", i);
        scanf("%d", &c);
        if (c != 0)
            insert(head, c, i);
    }
}

void display(struct node *head)
{
    struct node *temp = head->next;
    while (temp != head)
    {
        printf("%dx^%d", temp->coeff, temp->power);
        if (temp->next != head)
            printf(" + ");
        temp = temp->next;
    }
    printf("\n");
}

struct node* add(struct node *p1, struct node *p2)
{
    struct node *sum = create();
    struct node *a = p1->next;
    struct node *b = p2->next;
    while (a != p1 && b != p2)
    {
        if (a->power == b->power)
        {
            insert(sum, a->coeff + b->coeff, a->power);
            a = a->next;
            b = b->next;
        }
        else if (a->power > b->power)
        {
            insert(sum, a->coeff, a->power);
            a = a->next;
        }
        else
        {
            insert(sum, b->coeff, b->power);
            b = b->next;
        }
    }
    while (a != p1)
    {
        insert(sum, a->coeff, a->power);
        a = a->next;
    }
    while (b != p2)
    {
        insert(sum, b->coeff, b->power);
        b = b->next;
    }
    return sum;
}

int main()
{
    struct node *POLY1, *POLY2, *POLYSUM;
    POLY1 = create();
    POLY2 = create();
    printf("\nEnter POLY1\n");
    read(POLY1);
    printf("\nEnter POLY2\n");
    read(POLY2);
    printf("\nPOLY1 = ");
    display(POLY1);
    printf("POLY2 = ");
    display(POLY2);
    POLYSUM = add(POLY1, POLY2);
    printf("POLYSUM = ");
    display(POLYSUM);
    return 0;
}`
  },
  {
    id: 6,
    title: "PART A - 6: BINARY TREE",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

struct node
{
    int data;
    struct node *left;
    struct node *right;
};

struct node* newNode(int data)
{
    struct node *temp;
    temp = (struct node*)malloc(sizeof(struct node));
    temp->data = data;
    temp->left = NULL;
    temp->right = NULL;
    return temp;
}

struct node* insert(struct node *root, int data)
{
    if (root == NULL)
        return newNode(data);
    if (data < root->data)
        root->left = insert(root->left, data);
    else
        root->right = insert(root->right, data);
    return root;
}

struct node* createTree()
{
    struct node *root = NULL;
    int n, i, data;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter elements: ");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &data);
        root = insert(root, data);
    }
    return root;
}

void preorder(struct node *root)
{
    if (root != NULL)
    {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

void inorder(struct node *root)
{
    if (root != NULL)
    {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

void postorder(struct node *root)
{
    if (root != NULL)
    {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

int main()
{
    struct node *root = NULL;
    int choice;
    do
    {
        printf("\n\n========== BINARY TREE MENU ==========");
        printf("\n1. Create Binary Tree");
        printf("\n2. Display Preorder");
        printf("\n3. Display Inorder");
        printf("\n4. Display Postorder");
        printf("\n5. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            root = createTree();
            printf("Binary Tree created successfully.\n");
            break;
        case 2:
            printf("Preorder: ");
            preorder(root);
            printf("\n");
            break;
        case 3:
            printf("Inorder: ");
            inorder(root);
            printf("\n");
            break;
        case 4:
            printf("Postorder: ");
            postorder(root);
            printf("\n");
            break;
        case 5:
            printf("Exiting...\n");
            break;
        default:
            printf("Invalid choice!\n");
        }
    } while (choice != 5);
    return 0;
}`
  },
  {
    id: 7,
    title: "PART B - 1: INFIX POSTFIX",
    code: String.raw`#include <stdio.h>
#include <ctype.h>
#include <string.h>
#define MAX 100

char stack[MAX];
int top = -1;

void push(char ch)
{
    stack[++top] = ch;
}

char pop()
{
    return stack[top--];
}

char peek()
{
    return stack[top];
}

int precedence(char ch)
{
    if (ch == '^')
        return 3;
    if (ch == '*' || ch == '/' || ch == '%')
        return 2;
    if (ch == '+' || ch == '-')
        return 1;
    return 0;
}

int isOpening(char ch)
{
    return ch == '(' || ch == '{' || ch == '[';
}

int isClosing(char ch)
{
    return ch == ')' || ch == '}' || ch == ']';
}

int matching(char open, char close)
{
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

int main()
{
    char infix[MAX], postfix[MAX];
    int i, k = 0;
    char ch;
    printf("Enter infix expression: ");
    scanf("%s", infix);
    top = -1;
    for (i = 0; infix[i] != '\0'; i++)
    {
        ch = infix[i];
        if (isalnum(ch))
        {
            postfix[k++] = ch;
        }
        else if (isOpening(ch))
        {
            push(ch);
        }
        else if (isClosing(ch))
        {
            if (top == -1 || !matching(peek(), ch))
            {
                printf("Invalid Expression\n");
                return 0;
            }
            while (top != -1 && !isOpening(peek()))
                postfix[k++] = pop();
            pop();
        }
        else if (ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '%' || ch == '^')
        {
            if (i == 0 || infix[i + 1] == '\0' || isOpening(infix[i + 1]) || isClosing(infix[i - 1]))
            {
                printf("Invalid Expression\n");
                return 0;
            }
            while (top != -1 && !isOpening(peek()) && precedence(peek()) >= precedence(ch))
            {
                postfix[k++] = pop();
            }
            push(ch);
        }
        else
        {
            printf("Invalid Character\n");
            return 0;
        }
    }
    while (top != -1)
    {
        if (isOpening(peek()))
        {
            printf("Invalid Expression\n");
            return 0;
        }
        postfix[k++] = pop();
    }
    postfix[k] = '\0';
    printf("Valid Infix Expression\n");
    printf("Postfix Expression: %s\n", postfix);
    return 0;
}`
  },
  {
    id: 8,
    title: "PART B - 2: STUDENT RECORD",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct student
{
    char usn[20];
    char name[30];
    int sem;
    char dept[20];
    struct student *next;
};

struct student *head = NULL;

void create()
{
    struct student *newnode, *temp;
    newnode = (struct student *)malloc(sizeof(struct student));
    printf("Enter USN: ");
    scanf("%s", newnode->usn);
    printf("Enter Name: ");
    scanf("%s", newnode->name);
    printf("Enter Semester: ");
    scanf("%d", &newnode->sem);
    printf("Enter Department: ");
    scanf("%s", newnode->dept);
    newnode->next = NULL;
    if (head == NULL)
        head = newnode;
    else
    {
        temp = head;
        while (temp->next != NULL)
            temp = temp->next;
        temp->next = newnode;
    }
    printf("Student added successfully!\n");
}

void display()
{
    struct student *temp = head;
    if (head == NULL)
    {
        printf("No records found.\n");
        return;
    }
    printf("\nUSN\tName\tSem\tDepartment\n");
    while (temp != NULL)
    {
        printf("%s\t%s\t%d\t%s\n", temp->usn, temp->name, temp->sem, temp->dept);
        temp = temp->next;
    }
}

void displaySemester()
{
    struct student *temp = head;
    int sem, found = 0;
    printf("Enter semester: ");
    scanf("%d", &sem);
    while (temp != NULL)
    {
        if (temp->sem == sem)
        {
            printf("%s\t%s\t%d\t%s\n", temp->usn, temp->name, temp->sem, temp->dept);
            found = 1;
        }
        temp = temp->next;
    }
    if (found == 0)
        printf("No students found in this semester.\n");
}

void insertAfter()
{
    struct student *temp = head;
    struct student *newnode;
    char name[30];
    printf("Enter student's name: ");
    scanf("%s", name);
    while (temp != NULL)
    {
        if (strcmp(temp->name, name) == 0)
            break;
        temp = temp->next;
    }
    if (temp == NULL)
    {
        printf("Student not found.\n");
        return;
    }
    newnode = (struct student *)malloc(sizeof(struct student));
    printf("Enter USN: ");
    scanf("%s", newnode->usn);
    printf("Enter Name: ");
    scanf("%s", newnode->name);
    printf("Enter Semester: ");
    scanf("%d", &newnode->sem);
    printf("Enter Department: ");
    scanf("%s", newnode->dept);
    newnode->next = temp->next;
    temp->next = newnode;
    printf("Student inserted successfully!\n");
}

void deleteStudent()
{
    struct student *temp = head;
    struct student *prev = NULL;
    char usn[20];
    printf("Enter USN to delete: ");
    scanf("%s", usn);
    while (temp != NULL)
    {
        if (strcmp(temp->usn, usn) == 0)
            break;
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL)
    {
        printf("Student not found.\n");
        return;
    }
    if (prev == NULL)
        head = temp->next;
    else
        prev->next = temp->next;
    free(temp);
    printf("Student deleted successfully!\n");
}

int main()
{
    int choice;
    while (1)
    {
        printf("\n--- STUDENT RECORD MENU ---\n");
        printf("1. Create Student Record\n");
        printf("2. Display All Records\n");
        printf("3. Display by Semester\n");
        printf("4. Insert After Name\n");
        printf("5. Delete by USN\n");
        printf("6. Exit\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            displaySemester();
            break;
        case 4:
            insertAfter();
            break;
        case 5:
            deleteStudent();
            break;
        case 6:
            exit(0);
        default:
            printf("Invalid choice!\n");
        }
    }
    return 0;
}`
  },
  {
    id: 9,
    title: "PART B - 3: MACHINE PARTS",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct part
{
    char partno[20];
    char model[20];
    char desc[50];
    struct part *left, *right;
};

struct part* createNode()
{
    struct part *newnode;
    newnode = (struct part*)malloc(sizeof(struct part));
    printf("Enter Part Number: ");
    scanf("%s", newnode->partno);
    printf("Enter Model Number: ");
    scanf("%s", newnode->model);
    printf("Enter Description: ");
    scanf(" %[^\n]", newnode->desc);
    newnode->left = NULL;
    newnode->right = NULL;
    return newnode;
}

struct part* insert(struct part *root, struct part *newnode)
{
    if (root == NULL)
        return newnode;
    if (strcmp(newnode->partno, root->partno) < 0)
        root->left = insert(root->left, newnode);
    else
        root->right = insert(root->right, newnode);
    return root;
}

struct part* search(struct part *root, char key[])
{
    if (root == NULL)
        return NULL;
    if (strcmp(root->partno, key) == 0 || strcmp(root->model, key) == 0)
        return root;
    struct part *result;
    result = search(root->left, key);
    if (result != NULL)
        return result;
    return search(root->right, key);
}

struct part* findMin(struct part *root)
{
    while (root->left != NULL)
        root = root->left;
    return root;
}

struct part* deleteNode(struct part *root, char key[])
{
    struct part *temp;
    if (root == NULL)
        return NULL;
    if (strcmp(root->partno, key) == 0 || strcmp(root->model, key) == 0)
    {
        if (root->left == NULL && root->right == NULL)
        {
            free(root);
            return NULL;
        }
        if (root->left == NULL)
        {
            temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL)
        {
            temp = root->left;
            free(root);
            return temp;
        }
        temp = findMin(root->right);
        strcpy(root->partno, temp->partno);
        strcpy(root->model, temp->model);
        strcpy(root->desc, temp->desc);
        root->right = deleteNode(root->right, temp->partno);
        return root;
    }
    root->left = deleteNode(root->left, key);
    if (root->left != NULL)
        return root;
    root->right = deleteNode(root->right, key);
    return root;
}

void display(struct part *root)
{
    if (root != NULL)
    {
        display(root->left);
        printf("\nPart Number: %s", root->partno);
        printf("\nModel Number: %s", root->model);
        printf("\nDescription: %s\n", root->desc);
        display(root->right);
    }
}

int main()
{
    struct part *root = NULL;
    struct part *result;
    int choice;
    char key[20];
    while (1)
    {
        printf("\n--- MACHINE PART REPOSITORY ---\n");
        printf("1. Add Part\n");
        printf("2. Delete Part\n");
        printf("3. Search Part\n");
        printf("4. Display All Parts\n");
        printf("5. Exit\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            root = insert(root, createNode());
            printf("Part added successfully.\n");
            break;
        case 2:
            printf("Enter Part Number or Model Number to delete: ");
            scanf("%s", key);
            result = search(root, key);
            if (result == NULL)
                printf("Part not found.\n");
            else
            {
                root = deleteNode(root, key);
                printf("Part deleted successfully.\n");
            }
            break;
        case 3:
            printf("Enter Part Number or Model Number to search: ");
            scanf("%s", key);
            result = search(root, key);
            if (result == NULL)
                printf("Part not found.\n");
            else
            {
                printf("\nPart Found!");
                printf("\nPart Number: %s", result->partno);
                printf("\nModel Number: %s", result->model);
                printf("\nDescription: %s\n", result->desc);
            }
            break;
        case 4:
            if (root == NULL)
                printf("No parts available.\n");
            else
                display(root);
            break;
        case 5:
            exit(0);
        default:
            printf("Invalid choice.\n");
        }
    }
    return 0;
}`
  },
  {
    id: 10,
    title: "PART B - 4: BST",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

struct node
{
    int key;
    struct node *left;
    struct node *right;
};

struct node* createNode(int key)
{
    struct node *newnode;
    newnode = (struct node*)malloc(sizeof(struct node));
    newnode->key = key;
    newnode->left = NULL;
    newnode->right = NULL;
    return newnode;
}

struct node* insert(struct node *root, int key)
{
    if (root == NULL)
        return createNode(key);
    if (key < root->key)
        root->left = insert(root->left, key);
    else if (key > root->key)
        root->right = insert(root->right, key);
    return root;
}

void inorder(struct node *root)
{
    if (root != NULL)
    {
        inorder(root->left);
        printf("%d ", root->key);
        inorder(root->right);
    }
}

void search(struct node *root, int key)
{
    if (root == NULL)
    {
        printf("Key not found\n");
        return;
    }
    if (root->key == key)
        printf("Key found\n");
    else if (key < root->key)
        search(root->left, key);
    else
        search(root->right, key);
}

int main()
{
    struct node *root = NULL;
    int choice, key;
    while (1)
    {
        printf("\n--- BST MENU ---\n");
        printf("1. Insert\n");
        printf("2. Display\n");
        printf("3. Search\n");
        printf("4. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
        case 1:
            printf("Enter key: ");
            scanf("%d", &key);
            root = insert(root, key);
            printf("Key inserted\n");
            break;
        case 2:
            printf("Inorder traversal: ");
            inorder(root);
            printf("\n");
            break;
        case 3:
            printf("Enter key to search: ");
            scanf("%d", &key);
            search(root, key);
            break;
        case 4:
            exit(0);
        default:
            printf("Invalid choice\n");
        }
    }
    return 0;
}`
  },
  {
    id: 11,
    title: "PART B - 5: EMPLOYEE INDEX",
    code: String.raw`#include <stdio.h>
#include <string.h>
#define MAX 100

struct employee
{
    int empno;
    char name[30];
    char desig[30];
    char dept[20];
};

struct employee emp[MAX];
int indexTable[MAX];
int n = 0;

void add()
{
    int id, i;
    if (n == MAX)
    {
        printf("Employee storage is full!\n");
        return;
    }
    printf("Enter Emp No: ");
    scanf("%d", &id);
    for (i = 0; i < n; i++)
    {
        if (emp[i].empno == id)
        {
            printf("Employee already exists!\n");
            return;
        }
    }
    emp[n].empno = id;
    printf("Enter Name: ");
    scanf("%29s", emp[n].name);
    printf("Enter Designation: ");
    scanf("%29s", emp[n].desig);
    printf("Enter Department: ");
    scanf("%19s", emp[n].dept);
    indexTable[n] = emp[n].empno;
    n++;
    printf("Employee added successfully!\n");
}

void search()
{
    int id, i;
    printf("Enter Emp No: ");
    scanf("%d", &id);
    for (i = 0; i < n; i++)
    {
        if (indexTable[i] == id)
        {
            printf("\nEmployee Details\n");
            printf("Emp No     : %d\n", emp[i].empno);
            printf("Name       : %s\n", emp[i].name);
            printf("Designation: %s\n", emp[i].desig);
            printf("Department: %s\n", emp[i].dept);
            return;
        }
    }
    printf("Employee not found!\n");
}

void deleteEmp()
{
    int id, i, j;
    printf("Enter Emp No to delete: ");
    scanf("%d", &id);
    for (i = 0; i < n; i++)
    {
        if (indexTable[i] == id)
        {
            for (j = i; j < n - 1; j++)
            {
                emp[j] = emp[j + 1];
                indexTable[j] = indexTable[j + 1];
            }
            n--;
            printf("Employee deleted successfully!\n");
            return;
        }
    }
    printf("Employee not found!\n");
}

void displayDept()
{
    char d[20];
    int i, found = 0;
    printf("Enter Department: ");
    scanf("%19s", d);
    printf("\nEmpNo\tName\tDesignation\n");
    for (i = 0; i < n; i++)
    {
        if (strcmp(emp[i].dept, d) == 0)
        {
            printf("%d\t%s\t%s\n", emp[i].empno, emp[i].name, emp[i].desig);
            found = 1;
        }
    }
    if (!found)
    {
        printf("No employees in this department.\n");
    }
}

int main()
{
    int ch;
    while (1)
    {
        printf("\n--- EMPLOYEE MENU ---\n");
        printf("1. Add Employee\n");
        printf("2. Search Employee\n");
        printf("3. Delete Employee\n");
        printf("4. Display by Department\n");
        printf("5. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &ch);
        switch (ch)
        {
        case 1:
            add();
            break;
        case 2:
            search();
            break;
        case 3:
            deleteEmp();
            break;
        case 4:
            displayDept();
            break;
        case 5:
            printf("Exiting program...\n");
            return 0;
        default:
            printf("Invalid choice!\n");
        }
    }
    return 0;
}`
  },
  {
    id: 12,
    title: "PART B - 6: CITY GRAPH",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int a[20][20], n;
char city[20][30];
int visited[20];
int ch, i, v, u;
char name[30], name1[30], name2[30];

void create()
{
    int i, j;
    printf("Enter number of cities: ");
    scanf("%d", &n);
    printf("Enter city names:\n");
    for (i = 0; i < n; i++)
        scanf("%29s", city[i]);
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            a[i][j] = 0;
    for (i = 0; i < n; i++)
        for (j = i + 1; j < n; j++)
        {
            printf("Road between %s and %s (1/0): ", city[i], city[j]);
            scanf("%d", &a[i][j]);
            a[j][i] = a[i][j];
        }
}

void display()
{
    int i, j;
    printf("\n%-12s", "City");
    for (i = 0; i < n; i++)
        printf("%-12s", city[i]);
    printf("\n");
    for (i = 0; i < n; i++)
    {
        printf("%-12s", city[i]);
        for (j = 0; j < n; j++)
            printf("%-12d", a[i][j]);
        printf("\n");
    }
}

void DFS(int v)
{
    int i;
    visited[v] = 1;
    printf("%s", city[v]);
    for (i = 0; i < n; i++)
        if (a[v][i] == 1 && visited[i] == 0)
            DFS(i);
}

int main()
{
    int ch, i, v, u;
    while (1)
    {
        printf("\n1.Create Graph\n2.Display Graph");
        printf("\n3.Reachable Cities\n4.Check Connectivity");
        printf("\n5.Exit\nEnter choice: ");
        scanf("%d", &ch);
        switch (ch)
        {
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            printf("Enter city name: ");
            scanf("%29s", name);
            for (i = 0; i < n; i++)
                visited[i] = 0;
            for (v = 0; v < n; v++)
                if (strcmp(city[v], name) == 0)
                    break;
            if (v < n)
                DFS(v);
            else
                printf("City not found");
            break;
        case 4:
            printf("Enter two city names: ");
            scanf("%29s %29s", name1, name2);
            for (v = 0; v < n; v++)
                if (strcmp(city[v], name1) == 0)
                    break;
            for (u = 0; u < n; u++)
                if (strcmp(city[u], name2) == 0)
                    break;
            if (v == n || u == n)
                printf("City not found");
            else
            {
                for (i = 0; i < n; i++)
                    visited[i] = 0;
                DFS(v);
                if (visited[u])
                    printf("\n%s and %s are connected via roads", name1, name2);
                else
                    printf("\nCities are not connected");
            }
            break;
        case 5:
            exit(0);
        default:
            printf("Invalid choice");
        }
    }
    return 0;
}`
  }
];
