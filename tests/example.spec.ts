import { test, expect } from '@playwright/test';
import { TodoActions } from './actions/todo';

test.describe('TodoMVC scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await new TodoActions(page).goto();
  });

  test('loads with empty list', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.expectEmptyState();
  });

  test('creates one todo and clears input', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodo('Buy milk');

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoLabels).toHaveText('Buy milk');
    await expect(todoPage.newTodoInput).toHaveValue('');
    await expect(todoPage.todoCount).toContainText('1 item left');
  });

  test('creates multiple todos including duplicate titles', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Task A', 'Task B', 'Task A']);

    await expect(todoPage.todoItems).toHaveCount(3);
    await expect(todoPage.todoLabels).toHaveText(['Task A', 'Task B', 'Task A']);
    await expect(todoPage.todoCount).toContainText('3 items left');
  });

  test('does not create todo for empty or whitespace-only input (negative)', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.newTodoInput.press('Enter');
    await expect(todoPage.todoItems).toHaveCount(0);

    await todoPage.newTodoInput.fill('     ');
    await todoPage.newTodoInput.press('Enter');
    await expect(todoPage.todoItems).toHaveCount(0);
  });

  test('toggles one item complete and active', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Write tests', 'Review PR']);

    const firstTodo = todoPage.todoItemAt(0);
    await todoPage.toggleTodo(0);
    await expect(firstTodo).toHaveClass(/completed/);
    await expect(todoPage.todoCount).toContainText('1 item left');

    await todoPage.untoggleTodo(0);
    await expect(firstTodo).not.toHaveClass(/completed/);
    await expect(todoPage.todoCount).toContainText('2 items left');
  });

  test('toggles all items complete and back', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['One', 'Two', 'Three']);

    await todoPage.toggleAll();
    await expect(todoPage.completedTodoItems).toHaveCount(3);
    await expect(todoPage.todoCount).toContainText('0 items left');

    await todoPage.untoggleAll();
    await expect(todoPage.completedTodoItems).toHaveCount(0);
    await expect(todoPage.todoCount).toContainText('3 items left');
  });

  test('filters active and completed todos', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Active item', 'Completed item']);
    await todoPage.toggleTodo(1);

    await todoPage.showActive();
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoLabels).toHaveText('Active item');

    await todoPage.showCompleted();
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoLabels).toHaveText('Completed item');

    await todoPage.showAll();
    await expect(todoPage.todoItems).toHaveCount(2);
  });

  test('clear completed appears only when needed', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Keep me', 'Remove me']);
    await expect(todoPage.clearCompletedButton).toBeHidden();

    await todoPage.toggleTodo(1);
    await expect(todoPage.clearCompletedButton).toBeVisible();

    await todoPage.clearCompleted();
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoLabels).toHaveText('Keep me');
    await expect(todoPage.clearCompletedButton).toBeHidden();
  });

  test('edits todo and saves with Enter', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodo('Old title');
    await todoPage.editTodo(0, 'New title');

    await expect(todoPage.todoLabelAt(0)).toHaveText('New title');
  });

  test('cancels edit with Escape (negative)', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodo('Stable title');
    await todoPage.cancelEdit(0, 'Unsaved title');

    await expect(todoPage.todoLabelAt(0)).toHaveText('Stable title');
  });

  test('deletes item when edited to empty value (negative)', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodo('Will be removed');
    await todoPage.removeTodoByEditingToEmpty(0);

    await expect(todoPage.todoItems).toHaveCount(0);
  });

  test('deletes item from destroy button', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Delete me', 'Keep me']);

    await todoPage.hoverTodo(0);
    await todoPage.destroyButtonAt(0).click();

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoLabels).toHaveText('Keep me');
  });

  test('persists todos after reload', async ({ page }) => {
    const todoPage = new TodoActions(page);

    await todoPage.addTodos(['Persisted 1', 'Persisted 2']);
    await todoPage.reload();

    await expect(todoPage.todoItems).toHaveCount(2);
    await expect(todoPage.todoLabels).toHaveText(['Persisted 1', 'Persisted 2']);
  });
});
