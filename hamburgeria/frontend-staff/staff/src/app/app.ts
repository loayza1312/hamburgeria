import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  orders: any[] = [];

  constructor(private http: HttpClient) {
    this.loadOrders();
  }

  loadOrders() {
    this.http.get('/orders').subscribe((res: any) => {
      this.orders = res;
    });
  }

  setStatus(id: number, status: string) {
    this.http.put(`/orders/${id}`, { status }).subscribe(() => {
      this.loadOrders();
    });
  }
}