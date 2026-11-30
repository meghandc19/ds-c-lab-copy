window.PROGRAMS = [
  {
    id: 1,
    title: "Library Book Management",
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
        scanf(" %[^\n]", books[i].Title);
        printf("Enter Author: ");
        scanf(" %[^\n]", books[i].Author);
        printf("Enter Price: ");
        scanf("%f", &books[i].Price);
        books[i].Availability = 1;
    }
    N += newBooks;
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
        printf("\nBook ID     : %d", books[i].Book_ID);
        printf("\nTitle       : %s", books[i].Title);
        printf("\nAuthor      : %s", books[i].Author);
        printf("\nPrice       : %.2f", books[i].Price);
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
            printf("Book ID     : %d\n", books[i].Book_ID);
            printf("Title       : %s\n", books[i].Title);
            printf("Author      : %s\n", books[i].Author);
            printf("Price       : %.2f\n", books[i].Price);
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
                printf("Book is already issued!\n");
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
                printf("Book was not issued!\n");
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
        printf("\n\n========== LIBRARY MENU ==========");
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
            case 1: create(); break;
            case 2: display(); break;
            case 3: search(); break;
            case 4: issueBook(); break;
            case 5: returnBook(); break;
            case 6: printf("\nExiting program...\n"); break;
            default: printf("\nInvalid choice!\n");
        }
    } while (choice != 6);
    free(books);
    return 0;
}`
  },
  {
    id: 2,
    title: "Sparse Matrix",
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
        scanf("%d %d %d", &a[i].row, &a[i].col, &a[i].value);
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
                printf("0\t");
        }
        printf("\n");
    }
}

void displaySparse(struct Term a[])
{
    int i;
    printf("\nRow\tColumn\tValue\n");
    for (i = 0; i <= a[0].value; i++)
        printf("%d\t%d\t%d\n", a[i].row, a[i].col, a[i].value);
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
    int i = 1, j = 1, k = 1, value;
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
            sum[k++] = a[i++];
        else if (b[j].row < a[i].row || (a[i].row == b[j].row && b[j].col < a[i].col))
            sum[k++] = b[j++];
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
        sum[k++] = a[i++];
    while (j <= b[0].value)
        sum[k++] = b[j++];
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
    title: "Infix to Postfix",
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
    if (ch == '^') return 3;
    if (ch == '*' || ch == '/' || ch == '%') return 2;
    if (ch == '+' || ch == '-') return 1;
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
    char infix[MAX], postfix[MAX], ch;
    int i, k = 0;
    printf("Enter infix expression: ");
    scanf("%s", infix);
    top = -1;
    for (i = 0; infix[i] != '\0'; i++)
    {
        ch = infix[i];
        if (isalnum(ch))
            postfix[k++] = ch;
        else if (isOpening(ch))
            push(ch);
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
                postfix[k++] = pop();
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
    id: 4,
    title: "Polynomial Addition",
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
    struct node *a = p1->next, *b = p2->next;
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
    id: 5,
    title: "Printer Queue",
    code: String.raw`#include <stdio.h>
#define MAX 20

int queue[MAX];
int front = -1, rear = -1;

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
        printf("\nNumber of print jobs waiting: 0\n");
    else
        printf("\nNumber of print jobs waiting: %d\n", rear - front + 1);
}

int main()
{
    int choice;
    do
    {
        printf("\n========== PRINTER QUEUE ==========");
        printf("\n1. Add Print Job");
        printf("\n2. Process Print Job");
        printf("\n3. Display Number of Waiting Jobs");
        printf("\n4. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
            case 1: addJob(); break;
            case 2: processJob(); break;
            case 3: displayCount(); break;
            case 4: printf("\nExiting program...\n"); break;
            default: printf("\nInvalid choice!\n");
        }
    } while (choice != 4);
    return 0;
}`
  },
  {
    id: 6,
    title: "Stack Using Array",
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
        printf("%d\n", stack[i]);
    printf("Top = %d\n", top);
}

int main()
{
    int choice;
    do
    {
        printf("\n========== STACK MENU ==========");
        printf("\n1. Push");
        printf("\n2. Pop");
        printf("\n3. Display Stack");
        printf("\n4. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);
        switch (choice)
        {
            case 1: push(); break;
            case 2: pop(); break;
            case 3: display(); break;
            case 4: printf("\nExiting program...\n"); break;
            default: printf("\nInvalid choice!\n");
        }
    } while (choice != 4);
    return 0;
}`
  }
];
