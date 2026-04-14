import { type Page } from '@playwright/test';

export abstract class TodoPage {
  constructor(readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', { name: 'todos' });
  }

  get newTodoInput() {
    return this.page.getByPlaceholder('What needs to be done?');
  }

  get todoItems() {
    return this.page.locator('.todo-list li');
  }

  get completedTodoItems() {
    return this.page.locator('.todo-list li.completed');
  }

  get todoLabels() {
    return this.page.locator('.todo-list li label');
  }

  get mainSection() {
    return this.page.locator('.main');
  }

  get footer() {
    return this.page.locator('.footer');
  }

  get todoCount() {
    return this.page.locator('.todo-count');
  }

  get toggleAllCheckbox() {
    return this.page.getByRole('checkbox', { name: '❯Mark all as complete' });
  }

  get clearCompletedButton() {
    return this.page.getByRole('button', { name: 'Clear completed' });
  }

  get allFilter() {
    return this.page.getByRole('link', { name: 'All' });
  }

  get activeFilter() {
    return this.page.getByRole('link', { name: 'Active' });
  }

  get completedFilter() {
    return this.page.getByRole('link', { name: 'Completed' });
  }

  todoItemAt(index: number) {
    return this.todoItems.nth(index);
  }

  todoCheckboxAt(index: number) {
    return this.todoItemAt(index).getByRole('checkbox');
  }

  todoLabel(title: string) {
    return this.page.getByText(title, { exact: true });
  }

  editInputAt(index: number) {
    return this.todoItemAt(index).locator('.edit');
  }

  destroyButtonAt(index: number) {
    return this.todoItemAt(index).getByRole('button', { name: 'Delete' });
  }

  todoLabelAt(index: number) {
    return this.todoItemAt(index).locator('label');
  }
}