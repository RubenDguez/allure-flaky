import { expect } from '@playwright/test';
import { TodoPage } from '../pages/todo';

export class TodoActions extends TodoPage {
  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc/#/');
    await expect(this.heading).toBeVisible();
  }

  async addTodo(title: string) {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(titles: string[]) {
    for (const title of titles) {
      await this.addTodo(title);
    }
  }

  async editTodo(index: number, title: string) {
    await this.todoLabelAt(index).dblclick();
    const editInput = this.editInputAt(index);
    await editInput.fill(title);
    await editInput.press('Enter');
  }

  async cancelEdit(index: number, title: string) {
    await this.todoLabelAt(index).dblclick();
    const editInput = this.editInputAt(index);
    await editInput.fill(title);
    await editInput.press('Escape');
  }

  async removeTodoByEditingToEmpty(index: number) {
    await this.todoLabelAt(index).dblclick();
    const editInput = this.editInputAt(index);
    await editInput.fill('');
    await editInput.press('Enter');
  }

  async toggleTodo(index: number) {
    await this.todoCheckboxAt(index).check();
  }

  async untoggleTodo(index: number) {
    await this.todoCheckboxAt(index).uncheck();
  }

  async toggleAll() {
    await this.toggleAllCheckbox.check();
  }

  async untoggleAll() {
    await this.toggleAllCheckbox.uncheck();
  }

  async hoverTodo(index: number) {
    await this.todoItemAt(index).hover();
  }

  async clearCompleted() {
    await this.clearCompletedButton.click();
  }

  async showActive() {
    await this.activeFilter.click();
  }

  async showCompleted() {
    await this.completedFilter.click();
  }

  async showAll() {
    await this.allFilter.click();
  }

  async reload() {
    await this.page.reload();
  }

  async expectEmptyState() {
    await expect(this.todoItems).toHaveCount(0);
    await expect(this.mainSection).toBeHidden();
    await expect(this.footer).toBeHidden();
  }
}