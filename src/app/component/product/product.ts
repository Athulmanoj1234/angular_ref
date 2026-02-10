import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styles: ``,
})
export class Product implements OnInit  {
  route = inject(ActivatedRoute);
  id: string | null = '';
  paramType: string | null = '';
  // id = this.route.snapshot.paramMap.get('id');
  
  ngOnInit(): void {
    this.route.paramMap.subscribe(param => this.id = param.get('id') == null || '' ? null : param.get('id') );

    console.log(this.route.queryParams.subscribe(param => console.log("the query params is:", param['param'])));
  }
}
