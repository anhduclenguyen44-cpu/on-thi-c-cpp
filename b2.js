// Bài 7–13: con trỏ, bộ nhớ, hàm, kiểu cấu trúc, tệp
L(String.raw`
@lesson con-tro | Con trỏ cơ bản | Con trỏ và hàm | Slide 2.2.1
@lead Con trỏ là biến chứa địa chỉ của biến khác. Hãy vẽ ô nhớ và mũi tên, gần như mọi câu hỏi con trỏ sẽ tự lộ đáp án.
@basic
### Hai toán tử
- §&x§: lấy địa chỉ của x.
- §*p§: đi theo mũi tên, đến ô mà p đang trỏ tới.
<<<c
int a = 10;
int *p = &a;     // p chứa địa chỉ của a
*p = 25;         // sửa a thông qua p
printf("%d", a);
>>>
>> 25
Dấu §*§ có hai vai trò khác nhau. Trong khai báo §int *p§, nó nói p là con trỏ. Trong biểu thức §*p = 25§, nó nói "ô mà p trỏ tới".
### Kiểu của con trỏ
Con trỏ §int*§ chỉ nhận địa chỉ của §int§. Gán §double *dp = &i;§ với i là §int§ là sai (đúng câu 19 đề 20241). Mọi con trỏ trên máy 64 bit đều rộng 8 byte, bất kể trỏ tới kiểu gì.
### Con trỏ NULL
§NULL§ (trong C++ là §nullptr§) nghĩa là "không trỏ đi đâu". Dùng §*p§ khi p là NULL sẽ làm chương trình sập.
@@trace Gán con trỏ khác với gán giá trị
<<<c
int main() {
    int a = 5, b = 9;
    int *p = &a, *q = &b;
    *p = *q;
    p = q;
    *p = 1;
    printf("%d %d", a, b);
}
>>>
2 | main: a=5; b=9 | Hai biến thường.
3 | main: a=5; b=9; p=->a; q=->b | p trỏ tới a, q trỏ tới b.
4 | main: a=9; b=9; p=->a; q=->b | *p = *q chép GIÁ TRỊ. Mũi tên không đổi.
5 | main: a=9; b=9; p=->b; q=->b | p = q chép ĐỊA CHỈ. Giờ cả hai cùng trỏ tới b.
6 | main: a=9; b=1; p=->b; q=->b | Sửa qua p nên b đổi, a không bị ảnh hưởng.
7 | = | In kết quả. | 9 1
@@end
@must
- §*p = *q§ chép giá trị, §p = q§ chép địa chỉ. Đây là điểm bị hỏi nhiều nhất.
- §int* p, q;§ khai báo p là con trỏ nhưng **q chỉ là int**. Muốn cả hai: §int *p, *q;§.
- §*&a§ chính là §a§.
- Con trỏ chưa khởi tạo chứa địa chỉ rác. Ghi vào §*p§ lúc đó là lỗi.
- §(*p)++§ tăng giá trị ở ô được trỏ; §*p++§ lấy giá trị rồi dời con trỏ.
- §*p + 1§ là (giá trị) + 1, không phải giá trị ở ô kế tiếp (ô kế tiếp là §*(p + 1)§).
@adv
### const với con trỏ
Đọc khai báo **từ phải sang trái**:
| Khai báo | Sửa §*p§ | Đổi §p§
| §const int *p§ hoặc §int const *p§ | không | được
| §int * const p§ | được | không
| §const int * const p§ | không | không
### Con trỏ tới con trỏ
§int **pp = &p;§ thì §*pp§ là p, còn §**pp§ là biến mà p trỏ tới. Dùng khi cần thay đổi chính con trỏ bên trong một hàm.
@@trace Con trỏ cấp hai
<<<c
int main() {
    int a = 1, b = 2;
    int *p = &a;
    int **pp = &p;
    **pp = 10;
    *pp = &b;
    *p = 20;
    printf("%d %d", a, b);
}
>>>
3 | main: a=1; b=2; p=->a | p trỏ tới a.
4 | main: a=1; b=2; p=->a; pp=->p | pp trỏ tới chính p.
5 | main: a=10; b=2; p=->a; pp=->p | Đi hai mũi tên: pp → p → a.
6 | main: a=10; b=2; p=->b; pp=->p | *pp là p, nên lệnh này bẻ mũi tên của p sang b.
7 | main: a=10; b=20; p=->b; pp=->p | p giờ trỏ tới b.
8 | = | In kết quả. | 10 20
@@end
### Con trỏ void
§void *§ nhận mọi kiểu địa chỉ nhưng không thể viết §*p§ trực tiếp, phải ép kiểu: §*(int*)p§. Trong C, §void*§ tự đổi sang kiểu con trỏ khác; trong C++ phải ép tường minh.
@quiz
? (Đề 20241, câu 10) Giá trị của x và y sau đoạn lệnh:
<<<
int x = 5, y = 7; int *p = &x; int &r = x; *p += 2; y += r;
>>>
% cout << "x=" << x << ", y=" << y;
= x=7, y=14
- x=5, y=12
- x=5, y=7
- x=7, y=12
! p trỏ tới x và r là tên khác của x. x = 7, nên r cũng là 7 và y = 14.
? (Đề 20241, câu 16) Cho biết kết quả:
<<<
int a = 5, b = 10;
int* p = (a > b ? &a : &b);
cout << *p + 1 << endl;
>>>
= 11
- 10
- 6
- 5
! 5 > 10 sai nên p trỏ tới b. §*p + 1§ = 10 + 1.
? (Đề 20241, câu 19) Khai báo con trỏ nào **không** hợp lệ?
= int i; double* dp = &i;
- int *pi = 0;
- int *ip;
- string s, *sp = 0;
! Con trỏ §double*§ không nhận địa chỉ của §int§. Gán 0 cho con trỏ là gán NULL, hợp lệ.
? Cho biết kết quả trên màn hình:
<<<c
int x = 3, y = 4;
int *p = &x, *q = &y;
*p = *p * *q;
q = p;
*q += 1;
printf("%d %d", x, y);
>>>
= 13 4
- 12 5
- 12 4
- 13 5
! x = 12. Sau §q = p§, q cũng trỏ tới x nên §*q += 1§ làm x = 13. y không đổi.
? Với §int* p, q;§ kiểu của §q§ là gì?
= int
- int*
- int**
- Báo lỗi
! Dấu §*§ chỉ gắn với tên ngay sau nó.
? Cho §int a = 1, b = 2; const int *p = &a;§ Lệnh nào **sai**?
= *p = 5;
- p = &b;
- a = 5;
- b = *p;
! p trỏ tới "const int" nên không sửa được qua p, nhưng được trỏ đi nơi khác. Biến a vẫn sửa trực tiếp được.
? Cho biết kết quả trên màn hình:
<<<c
int a = 5, *p = &a, **pp = &p;
(**pp)++;
*p = *p * 2;
printf("%d", a);
>>>
= 12
- 10
- 11
- 6
! §**pp§ là a, tăng thành 6. Rồi §*p§ cũng là a, nhân 2 thành 12.
? Trên máy 64 bit, §sizeof(char*)§ và §sizeof(double*)§ lần lượt là:
= 8 và 8
- 1 và 8
- 4 và 8
- 1 và 4
! Con trỏ nào cũng chỉ chứa một địa chỉ, nên cùng kích thước.
`);

L(String.raw`
@lesson con-tro-mang | Con trỏ và mảng | Con trỏ và hàm | Slide 2.2.2
@lead §a[i]§ và §*(a + i)§ là một. Hiểu được điều này thì phép cộng trừ con trỏ không còn khó.
@basic
### Tên mảng là địa chỉ phần tử đầu
<<<c
int a[] = {10, 20, 30, 40};
int *p = a;              // giống p = &a[0]
printf("%d %d %d", *p, *(p + 2), p[3]);
>>>
>> 10 30 40
### Cộng trừ con trỏ tính theo phần tử
§p + 1§ nhảy đúng §sizeof(kiểu)§ byte, tức là tới phần tử kế tiếp. Hiệu hai con trỏ cùng kiểu cho **số phần tử** ở giữa, không phải số byte.
@@ptr
@must
- §a[i]§ ≡ §*(a + i)§ ≡ §p[i]§ khi §p = a§.
- Tên mảng là hằng: §a++§ và §a = p§ là lỗi, còn §p++§ thì được.
- §sizeof(a)§ là cỡ cả mảng, §sizeof(p)§ chỉ là cỡ con trỏ (8 byte trên máy 64 bit).
- Chỉ số âm hợp lệ với con trỏ nếu ô đó thuộc mảng: §p = a + 2; p[-1]§ là §a[1]§.
| Biểu thức | Giá trị trả về | Thay đổi gì
| §*p++§ | §*p§ cũ | p dời sang phần tử sau
| §*++p§ | giá trị ở phần tử sau | p dời trước
| §(*p)++§ | §*p§ cũ | giá trị ô tăng 1
| §++*p§ | §*p§ mới | giá trị ô tăng 1
@@trace Bốn biến thể của *p và ++
<<<c
int main() {
    int a[] = {10, 20, 30, 40};
    int *p = a, x, y;
    x = *p++;
    y = *++p;
    (*p)++;
    printf("%d %d %d %d", x, y, *p, (int)(p - a));
}
>>>
3 | main: a=[10,20,30,40]; p=->a[0]; x=??; y=?? | p trỏ tới a[0].
4 | main: a=[10,20,30,40]; p=->a[1]; x=10; y=?? | *p++ lấy 10 trước, rồi p dời sang a[1].
5 | main: a=[10,20,30,40]; p=->a[2]; x=10; y=30 | *++p dời p sang a[2] trước, rồi lấy 30.
6 | main: a=[10,20,31,40]; p=->a[2]; x=10; y=30 | (*p)++ tăng giá trị trong ô. Mũi tên đứng yên.
7 | = | p − a = 2 vì p cách đầu mảng 2 phần tử. | 10 30 31 2
@@end
@adv
### Mảng con trỏ và con trỏ mảng
- §int *p[4]§ là mảng gồm 4 con trỏ.
- §int (*p)[4]§ là một con trỏ trỏ tới mảng 4 số nguyên; §p + 1§ nhảy 16 byte. Đây là kiểu của tên mảng hai chiều §int m[3][4]§.
### Mảng hai chiều qua con trỏ
§m[i][j]§ ≡ §*(*(m + i) + j)§. Vì các hàng nằm liền nhau, có thể duyệt bằng §int *q = &m[0][0];§ và §q[i * N + j]§.
### So sánh con trỏ
Hai con trỏ trong cùng một mảng so sánh được bằng §<§, §>§. Mẫu thường gặp là đảo mảng bằng hai con trỏ chạy ngược chiều.
<<<c
int a[] = {1, 2, 3, 4, 5};
int *l = a, *r = a + 4;
while (l < r) { int t = *l; *l++ = *r; *r-- = t; }
for (int i = 0; i < 5; i++) printf("%d ", a[i]);
>>>
>> 5 4 3 2 1
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int arr[] = {1, 2, 3, 4, 5};
int *p = arr + 2;
p[-1] = 10;
printf("%d %d", arr[1], *p);
>>>
= 10 3
- 2 10
- 10 2
- 1 3
! p trỏ tới arr[2]. §p[-1]§ là arr[1], bị sửa thành 10.
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {5, 6, 7, 8};
int *p = a;
printf("%d ", *p++);
printf("%d ", *p);
printf("%d", *p + 1);
>>>
= 5 6 7
- 6 6 7
- 5 6 8
- 6 7 8
! §*p++§ in 5 rồi p sang a[1] = 6. §*p + 1§ là 6 + 1 = 7, chỉ tình cờ trùng với a[2].
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {2, 4, 6, 8, 10};
int *p = &a[1], *q = &a[4];
printf("%d %d", (int)(q - p), *q - *p);
>>>
= 3 6
- 12 6
- 3 3
- 6 3
! Hiệu con trỏ tính theo số phần tử: 4 − 1 = 3. Hiệu giá trị: 10 − 4 = 6.
? Với §int a[5]; int *p = a;§ lệnh nào **sai**?
= a++;
- p++;
- p = a + 3;
- *(a + 1) = 7;
! Tên mảng không phải biến con trỏ, không thay đổi được.
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {1, 2, 3, 4};
int *p = a + 1;
*p += *(p + 1);
++*p;
printf("%d %d", a[1], a[2]);
>>>
= 6 3
- 5 4
- 5 3
- 6 4
! a[1] = 2 + 3 = 5, rồi §++*p§ tăng giá trị ô đó thành 6. a[2] giữ nguyên.
? Trên máy 64 bit, kết quả là gì?
<<<c
float arr[5];
float *p = arr;
printf("%d %d", (int)sizeof(arr), (int)sizeof(p));
>>>
= 20 8
- 20 20
- 5 8
- 8 8
! Mảng 5·4 = 20 byte. Con trỏ 8 byte.
? Khai báo nào là **một con trỏ trỏ tới mảng 4 số nguyên**?
= int (*p)[4];
- int *p[4];
- int **p[4];
- int p[4];
! Ngoặc làm §*§ gắn với p trước. Không có ngoặc thì là mảng 4 con trỏ.
? Cho biết kết quả trên màn hình:
<<<c
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
printf("%d %d", *(*(m + 1) + 2), *(m[0] + 1));
>>>
= 6 2
- 5 2
- 6 4
- 3 5
! §*(*(m + 1) + 2)§ là m[1][2] = 6. §*(m[0] + 1)§ là m[0][1] = 2.
`);

L(String.raw`
@lesson cap-phat-dong | Cấp phát bộ nhớ động | Con trỏ và hàm | Slide 2.2.3, 5.1 (new và delete)
@lead Khi chưa biết trước cần bao nhiêu bộ nhớ, ta xin hệ thống lúc chạy. Xin được thì phải trả, và chỉ trả đúng một lần.
@basic
### Stack và heap
| | Stack | Heap
| Chứa gì | biến cục bộ, tham số | vùng do §malloc§ / §new§ cấp
| Ai giải phóng | tự động khi ra khỏi khối | lập trình viên
| Tên | có tên biến | không tên, chỉ truy cập qua con trỏ
### Trong C: malloc, calloc, realloc, free
<<<c
int n = 5;
int *a = (int *)malloc(n * sizeof(int));   // giá trị rác
int *b = (int *)calloc(n, sizeof(int));    // toàn số 0
if (a == NULL) return 1;                   // hết bộ nhớ
a[0] = 7;
a = (int *)realloc(a, 10 * sizeof(int));   // nới rộng, giữ dữ liệu cũ
printf("%d %d", a[0], b[4]);
free(a); free(b);
>>>
>> 7 0
### Trong C++: new và delete
<<<
int *p = new int(5);       // một số, khởi tạo bằng 5
int *a = new int[3];       // mảng 3 số, giá trị rác
int *z = new int[3]();     // mảng 3 số 0
cout << *p << z[2];
delete p;                  // cho new
delete[] a; delete[] z;    // cho new[]
>>>
>> 50
@@trace Con trỏ, heap và con trỏ treo
<<<
int main() {
    int *p = new int[3];
    for (int i = 0; i < 3; i++) p[i] = i * i;
    int *q = p;
    q[1] = 50;
    cout << p[1];
    delete[] p;
    p = NULL;
}
>>>
2 | main: p=->h # heap: h=[??,??,??] | new int[3] cấp 3 ô trên heap. Giá trị ban đầu là rác.
3 | main: p=->h # heap: h=[0,1,4] | Gán 0, 1, 4.
4 | main: p=->h; q=->h # heap: h=[0,1,4] | q = p không tạo mảng mới. Hai con trỏ cùng một vùng nhớ.
5 | main: p=->h; q=->h # heap: h=[0,50,4] | Sửa qua q.
6 | = | Đọc qua p vẫn thấy thay đổi. | 50
7 | main: p=->h; q=->h # heap: h=† | Vùng nhớ đã trả lại. p và q giờ là con trỏ treo, không được dùng nữa.
8 | main: p=NULL; q=->h # heap: h=† | Gán NULL cho p là thói quen tốt. Nhưng q vẫn treo.
@@end
@must
- Ghép cặp đúng: §malloc§–§free§, §new§–§delete§, §new[]§–§delete[]§. Không trộn lẫn.
- §new int[10]§ là 10 phần tử, §new int(10)§ là **một** số có giá trị 10.
- Vùng nhớ mới của §malloc§ và §new int[n]§ chứa giá trị không xác định (câu 28 đề 20241).
- C++ bắt buộc ép kiểu kết quả §malloc§: §int *a = malloc(40);§ là lỗi trong C++ nhưng đúng trong C.
- Ba lỗi kinh điển: **rò rỉ** (mất con trỏ mà chưa giải phóng), **con trỏ treo** (dùng sau khi giải phóng), **giải phóng hai lần**.
- Chép chuỗi vào vùng động phải xin §strlen(s) + 1§ byte.
@adv
### Mảng hai chiều động
<<<
int m = 2, n = 3;
int **a = new int*[m];
for (int i = 0; i < m; i++) a[i] = new int[n];
a[1][2] = 9;
cout << a[1][2];
for (int i = 0; i < m; i++) delete[] a[i];   // trả từng hàng trước
delete[] a;                                  // rồi trả mảng con trỏ
>>>
>> 9
Khác với §int a[2][3]§, các hàng ở đây có thể nằm rải rác trên heap.
### Cấp phát bên trong hàm
Truyền §int *p§ vào hàm rồi §p = new int§ bên trong thì con trỏ bên ngoài **không đổi**, vì p chỉ là bản sao. Cần §int **p§, §int *&p§ hoặc trả con trỏ về bằng §return§.
### new với đối tượng
§new§ gọi hàm tạo, §delete§ gọi hàm hủy. §malloc§ và §free§ thì không. Dùng §delete§ thay cho §delete[]§ với mảng đối tượng là hành vi không xác định.
@quiz
? (Đề 20241, câu 28) Cho biết kết quả:
<<<x
int* myArray = new int[2];
cout << myArray[0];
>>>
= Giá trị ngẫu nhiên/không xác định
- 0
- 1
- -1
! §new int[2]§ không khởi tạo giá trị. Muốn toàn 0 phải viết §new int[2]()§. Khi chạy thử có thể thấy 0, nhưng đó chỉ là may mắn.
? (Đề 20241, câu 31) Cho biết kết quả:
<<<
int* ptr = new int[10];
for (int i = 0; i < 10; i++) { ptr[i] = i + 1; }
cout << ptr[2];
delete[] ptr; ptr = NULL;
>>>
= 3
- 2
- 4
- 1
! ptr[2] = 2 + 1 = 3. Lệnh in chạy trước khi giải phóng nên an toàn.
? (Đề 20241, câu 24) Cách khai báo một mảng động trong C++?
= int *arr = new int[10];
- int arr[10];
- int *arr = int[10];
- int *arr = malloc(10*sizeof(int));
! §int arr[10]§ là mảng tĩnh. §malloc§ trong C++ phải có §(int*)§ phía trước.
? §int *p = new int(3);§ làm gì?
= Cấp phát một số nguyên có giá trị 3
- Cấp phát mảng 3 số nguyên
- Cấp phát 3 byte
- Báo lỗi cú pháp
! Ngoặc tròn là khởi tạo giá trị, ngoặc vuông mới là số phần tử.
? Đoạn mã sau mắc lỗi gì?
<<<x
int *p = new int[5];
p = new int[10];
delete[] p;
>>>
= Rò rỉ bộ nhớ (5 phần tử đầu không được giải phóng)
- Giải phóng hai lần
- Con trỏ treo
- Không có lỗi
! Gán p sang vùng mới làm mất địa chỉ vùng cũ, không còn cách nào giải phóng nó.
? Cho biết kết quả trên màn hình:
<<<
int *a = new int(4);
int *b = a;
*b += 3;
b = new int(1);
cout << *a << " " << *b;
>>>
= 7 1
- 4 1
- 7 7
- 1 1
! Lúc đầu a và b cùng một ô nên §*b += 3§ làm §*a§ = 7. Sau đó b sang ô mới, không ảnh hưởng a.
? Để chép chuỗi §s§ vào vùng nhớ động, cần cấp phát bao nhiêu byte?
= strlen(s) + 1
- strlen(s)
- sizeof(s)
- strlen(s) - 1
! Thêm 1 byte cho §'\0'§. Nếu s là con trỏ thì §sizeof(s)§ chỉ cho 8.
? Cho biết kết quả trên màn hình:
<<<
void cap(int *p) { p = new int(99); }
int main() { int x = 5; int *q = &x;
  cap(q); cout << *q; }
>>>
= 5
- 99
- Giá trị không xác định
- Báo lỗi
! Hàm nhận bản sao của con trỏ. Bản sao bị đổi, q vẫn trỏ tới x. Ô chứa 99 bị rò rỉ.
`);

L(String.raw`
@lesson ham | Hàm và cách truyền tham số | Con trỏ và hàm | Slide 3.1 – 3.2
@lead C luôn truyền bản sao. Muốn hàm sửa được biến bên ngoài, phải đưa cho nó địa chỉ hoặc (trong C++) một tham chiếu.
@basic
### Khai báo, định nghĩa, lời gọi
<<<
int cong(int a, int b);          // nguyên mẫu (prototype)
int main() {
    cout << cong(2, 3);          // 2 và 3 là tham số thực
}
int cong(int a, int b) {         // a và b là tham số hình thức
    return a + b;
}
>>>
>> 5
Hàm phải được khai báo trước khi gọi. Hàm §void§ không trả về giá trị. Gặp §return§ là thoát hàm ngay.
### Ba cách truyền tham số
| Cách | Viết trong hàm | Khi gọi | Sửa được biến gốc?
| Tham trị | §void f(int x)§ | §f(a)§ | không
| Con trỏ | §void f(int *x)§ | §f(&a)§ | có, qua §*x§
| Tham chiếu (C++) | §void f(int &x)§ | §f(a)§ | có
@@trace Hàm hoán vị sai (câu 3 đề 20241)
<<<
void hoanvi(int *px, int *py) {
    int *z;
    z = px; px = py; py = z;
}
int main() {
    int a = 15, b = 21;
    hoanvi(&a, &b);
    cout << a << " " << b;
}
>>>
6 | main: a=15; b=21 | Hai biến trong main.
1 | main: a=15; b=21 # hoanvi: px=->a; py=->b | Gọi hàm. px và py là bản sao của hai địa chỉ.
3 | main: a=15; b=21 # hoanvi: px=->b; py=->a; z=->a | Chỉ hai mũi tên bị đổi chỗ. Không có dấu * nào nên a và b chưa hề bị động tới.
7 | main: a=15; b=21 | Hàm kết thúc, px, py, z biến mất.
8 | = | a và b vẫn như cũ. | 15 21
@@end
@@trace Hàm hoán vị đúng
<<<
void hoanvi(int *px, int *py) {
    int z;
    z = *px; *px = *py; *py = z;
}
int main() {
    int a = 15, b = 21;
    hoanvi(&a, &b);
    cout << a << " " << b;
}
>>>
6 | main: a=15; b=21 | Hai biến trong main.
1 | main: a=15; b=21 # hoanvi: px=->a; py=->b | Cũng nhận hai địa chỉ.
3 | main: a=21; b=15 # hoanvi: px=->a; py=->b; z=15 | Có dấu * nên giá trị trong hai ô được đổi. Mũi tên đứng yên.
7 | main: a=21; b=15 | Hàm kết thúc, thay đổi vẫn còn.
8 | = | Hoán vị thành công. | 21 15
@@end
@must
- Hoán vị bằng con trỏ: phải đổi §*px§ với §*py§. Đổi §px§ với §py§ thì **không có tác dụng gì** bên ngoài.
- Truyền mảng vào hàm là truyền địa chỉ phần tử đầu. Hàm **sửa được** phần tử gốc, và §sizeof§ bên trong chỉ cho cỡ con trỏ, nên phải truyền thêm số phần tử n.
- §int func(int& x) { x += 6; return x; }§ vừa sửa biến gốc vừa trả giá trị (câu 14 đề 20241).
- **Không trả về địa chỉ biến cục bộ**: §int z; return &z;§ tạo con trỏ treo.
- Trong C, §int foo()§ nhận số tham số không xác định, §int foo(void)§ mới là không tham số. Trong C++ hai cách như nhau.
@adv
### Con trỏ hàm
Tên hàm là địa chỉ của hàm. Khai báo §int (*f)(int, int)§ rồi gán §f = cong§, gọi §f(2, 3)§ hoặc §(*f)(2, 3)§.
<<<
int cong(int a, int b) { return a + b; }
int nhan(int a, int b) { return a * b; }
int tinh(int x, int y, int (*f)(int, int)) { return f(x, y); }
int main() {
    int (*bang[2])(int, int) = { cong, nhan };   // bảng hàm
    cout << tinh(3, 4, cong) << " " << bang[1](3, 4);
}
>>>
>> 7 12
### Trả về tham chiếu
§int& max(int &a, int &b)§ trả về chính biến lớn hơn, nên lời gọi có thể đứng **bên trái** phép gán: §max(x, y) = 7;§ sửa biến lớn hơn thành 7.
### Trả về mảng từ hàm
Có ba cách an toàn: cấp phát động trong hàm, dùng biến §static§, hoặc để bên gọi truyền mảng vào.
@quiz
? (Đề 20241, câu 3) Cho biết kết quả:
<<<
void hoanvi(int *px, int *py) { int *z; z = px; px = py; py = z; }
int main() { int a = 15, b = 21; hoanvi(&a, &b);
  cout << a << " " << b << endl; return 0; }
>>>
= 15 21
- 21 15
- 15 15
- Báo lỗi
! Hàm chỉ đổi bản sao của hai con trỏ. Muốn đổi giá trị phải dùng §*px§ và §*py§.
? (Đề 20241, câu 14) Cho biết kết quả:
<<<
int func(int& x) { x += 6; return x; }
int main() { int x = 4; int y = func(x);
  cout << x << ", " << y << endl; return 0; }
>>>
= 10, 10
- 10, 4
- 4, 10
- 4, 4
! x được truyền bằng tham chiếu nên biến gốc cũng thành 10.
? (Đề 20241, câu 29) Cho biết kết quả:
<<<
void updateValue(int *ptr) { *ptr = 20; }
int main() { int var = 10;
  updateValue(&var);
  cout << var; return 0; }
>>>
= 20
- 10
- 0
- Trả về giá trị rỗng (null type)
! §*ptr§ chính là var.
? Cho biết kết quả trên màn hình:
<<<
void f(int a, int &b, int *c) { a++; b++; (*c)++; }
int main() { int x = 1, y = 1, z = 1;
  f(x, y, &z); cout << x << y << z; }
>>>
= 122
- 222
- 112
- 121
! x truyền tham trị nên không đổi. y truyền tham chiếu và z truyền địa chỉ nên cùng tăng.
? Cho biết kết quả trên máy 64 bit:
<<<
int dem(int a[]) { return sizeof(a) / sizeof(a[0]); }
int main() { int m[10]; cout << dem(m) << " " << sizeof(m) / sizeof(m[0]); }
>>>
= 2 10
- 10 10
- 10 2
- 1 10
! Trong hàm, a là con trỏ 8 byte, 8/4 = 2. Ngoài hàm mới đúng là 10.
? Cho biết kết quả trên màn hình:
<<<
void tang(int a[], int n) { for (int i = 0; i < n; i++) a[i] *= 2; n = 0; }
int main() { int m[3] = {1, 2, 3}, n = 3;
  tang(m, n); cout << m[2] << n; }
>>>
= 63
- 33
- 60
- 30
! Phần tử mảng bị sửa thật nên m[2] = 6. Còn n truyền tham trị nên vẫn là 3.
? Cho biết kết quả trên màn hình:
<<<
int& lon(int &a, int &b) { return a > b ? a : b; }
int main() { int x = 5, y = 10;
  lon(x, y) = 7; cout << x << " " << y; }
>>>
= 5 7
- 7 10
- 7 7
- Báo lỗi
! Hàm trả về tham chiếu tới y (biến lớn hơn), nên phép gán sửa y thành 7.
? Hàm nào mắc lỗi trả về con trỏ treo?
= int* f() { int z = 5; return &z; }
- int* f() { static int z = 5; return &z; }
- int* f() { return new int(5); }
- int* f(int *z) { return z; }
! Biến cục bộ z bị hủy khi hàm kết thúc. Biến §static§ và vùng heap thì vẫn còn.
`);

L(String.raw`
@lesson pham-vi-de-quy | Phạm vi biến, static, đệ quy và macro | Con trỏ và hàm | Slide 3.3
@lead Biến sống ở đâu, sống bao lâu, và chuyện gì xảy ra khi một hàm tự gọi chính nó.
@basic
### Phạm vi
- Biến **toàn cục** khai báo ngoài mọi hàm, dùng được ở mọi nơi phía sau, tự khởi tạo bằng 0.
- Biến **cục bộ** chỉ sống trong khối §{ }§ của nó, không tự khởi tạo.
- Biến cục bộ cùng tên sẽ **che** biến ở phạm vi rộng hơn. Trong C++, §::x§ gọi biến toàn cục bị che.
### Biến static cục bộ
Chỉ khởi tạo **một lần** và giữ giá trị giữa các lần gọi, dù phạm vi vẫn chỉ trong hàm.
@@trace Biến thường và biến static
<<<c
int b = 10;
void f() {
    int a = 1;
    static int b = 100;
    printf("%d %d\n", a, b);
    a++; b++;
}
int main() {
    f();
    f();
    printf("%d", b);
}
>>>
9 | toàn cục: b=10; f.b=100 # main: | Biến static nằm ở vùng tĩnh, cạnh biến toàn cục, không nằm trong khung của f.
5 | toàn cục: b=10; f.b=100 # main: # f: a=1 | Tên b trong f là biến static, che biến toàn cục. | 1 100\n
6 | toàn cục: b=10; f.b=101 # main: # f: a=2 | Cả hai cùng tăng.
9 | toàn cục: b=10; f.b=101 # main: | f kết thúc, a biến mất nhưng f.b vẫn giữ 101.
5 | toàn cục: b=10; f.b=101 # main: # f: a=1 | Lần gọi thứ hai: a tạo mới bằng 1, dòng khởi tạo static bị bỏ qua. | 1 101\n
6 | toàn cục: b=10; f.b=102 # main: # f: a=2 | Lại tăng.
11 | toàn cục: b=10; f.b=102 # main: | Trong main, b là biến toàn cục, chưa ai đụng tới. | 10
@@end
### Đệ quy
Hàm tự gọi mình cần có **điểm dừng** và mỗi lần gọi phải tiến gần điểm dừng hơn. Mỗi lời gọi có khung biến riêng trên stack.
@@trace Giai thừa đệ quy
<<<
int gt(int n) {
    if (n <= 1) return 1;
    return n * gt(n - 1);
}
int main() {
    cout << gt(3);
}
>>>
6 | main: | Gọi gt(3).
3 | main: # gt(3): n=3 | Cần gt(2) mới nhân được, nên phải chờ.
3 | main: # gt(3): n=3 # gt(2): n=2 | Cần gt(1), lại chờ. Mỗi lời gọi có biến n riêng.
2 | main: # gt(3): n=3 # gt(2): n=2 # gt(1): n=1 | Đến điểm dừng, trả về 1.
3 | main: # gt(3): n=3 # gt(2): n=2 | gt(2) nhận 1, trả về 2 · 1 = 2.
3 | main: # gt(3): n=3 | gt(3) nhận 2, trả về 3 · 2 = 6.
6 | main: | main nhận 6 và in ra. | 6
@@end
### Macro
§#define§ chỉ **thay thế văn bản** trước khi biên dịch, không tính toán gì.
@must
- §static§ trong hàm: khởi tạo một lần, giữ giá trị, không khởi tạo thì bằng 0. §static§ ở biến toàn cục hoặc hàm: chỉ dùng được trong tệp nguồn đó.
- §extern§ báo rằng biến được định nghĩa ở tệp khác.
- Macro thiếu ngoặc là bẫy chắc chắn gặp: với §#define MUL(x,y) x*y§ thì §MUL(2+1,4)§ thành §2+1*4§ = 6. Cách làm: chép nguyên văn vào rồi tính.
- Lệnh in đặt **trước** lời gọi đệ quy thì in theo chiều đi, đặt **sau** thì in theo chiều về (ngược lại).
@@fib
@adv
### Đọc nhanh một hàm đệ quy
Viết công thức rồi tính từ điểm dừng ngược lên. Ví dụ §f(n) = n % 10 + f(n / 10)§ là tổng các chữ số.
### Fibonacci đệ quy rất chậm
§fib(n)§ gọi lại cùng một bài toán nhiều lần, số lời gọi tăng theo hàm mũ. Dùng vòng lặp hoặc lưu kết quả thì chỉ cần n bước.
### Chống include lặp
<<<x
#ifndef __DIENTICH_H__
#define __DIENTICH_H__
extern const double PI;        // định nghĩa thật nằm ở file .c
double dientich(double r);
#endif
>>>
### Tham số của main
§int main(int argc, char *argv[])§: §argc§ luôn ít nhất là 1 vì §argv[0]§ là tên chương trình.
@quiz
? (Đề 20241, câu 34) Cho biết kết quả:
<<<
int func(int v) { if (v == 0) return v;
  return 1 + (v & 0 ? v-2 : v/2); }
int main() { cout << func(7); }
>>>
= 4
- 1
- 7
- 3
! Hàm này **không** đệ quy. §v & 0§ luôn bằng 0 nên lấy v/2 = 3, cộng 1 được 4.
? Cho biết kết quả trên màn hình:
<<<
int dem() { static int c = 0; c++; return c; }
int main() { dem(); dem(); cout << dem(); }
>>>
= 3
- 1
- 0
- 2
! c chỉ khởi tạo một lần, tăng qua ba lời gọi.
? Cho biết kết quả trên màn hình:
<<<
int x = 10;
int main() { int x = 1;
  { int x = 2; x++; cout << x << " "; }
  cout << x << " " << ::x; }
>>>
= 3 1 10
- 3 3 10
- 3 2 1
- 2 1 10
! Mỗi khối có biến x riêng. §::x§ là biến toàn cục.
? Cho biết kết quả trên màn hình:
<<<
#define SQR(x) x*x
int main() { cout << SQR(2 + 3); }
>>>
= 11
- 25
- 10
- 13
! Thay văn bản: §2 + 3*2 + 3§ = 2 + 6 + 3 = 11.
? Cho biết kết quả trên màn hình:
<<<
void in(int n) { if (n == 0) return; in(n - 1); cout << n; }
int main() { in(4); }
>>>
= 1234
- 4321
- 01234
- 43210
! Lệnh in đứng sau lời gọi đệ quy nên chỉ chạy trên đường về, số nhỏ in trước.
? Cho biết kết quả trên màn hình:
<<<
int f(int n) { if (n < 10) return n; return n % 10 + f(n / 10); }
int main() { cout << f(2025); }
>>>
= 9
- 5202
- 2025
- 7
! Tổng các chữ số: 5 + 2 + 0 + 2 = 9.
? Cho biết kết quả trên màn hình:
<<<
int f(int n) { return n < 2 ? n : f(n - 1) + f(n - 2); }
int main() { cout << f(6); }
>>>
= 8
- 13
- 5
- 6
! Fibonacci với f(0) = 0, f(1) = 1: 0, 1, 1, 2, 3, 5, 8.
? Cho biết kết quả trên màn hình:
<<<
#define MUL(x,y) x*y
int main() { cout << 8 / MUL(1+1, 2); }
>>>
= 10
- 2
- 8
- 4
! Thay văn bản: §8 / 1+1*2§ = 8 + 2 = 10.
`);

L(String.raw`
@lesson struct | enum, struct, union và bit field | Con trỏ và hàm | Slide 4.1 – 4.3
@lead Gom nhiều dữ liệu vào một kiểu mới. Đề thi hay hỏi giá trị §enum§ và §sizeof§ của một §struct§.
@basic
### enum
Các tên trong §enum§ là hằng số nguyên, mặc định bắt đầu từ 0 và tăng 1. Gán giá trị cho một tên thì các tên sau đếm tiếp từ đó.
<<<c
enum Ngay { T2, T3, T4 = 10, T5, CN = 0 };
printf("%d %d %d %d", T2, T3, T5, CN);
>>>
>> 0 1 11 0
### struct
<<<
struct Diem { int x, y; };          // trong C: struct Diem d;
typedef struct { char ten[20]; float cpa; } SV;   // đặt tên kiểu bằng typedef
int main() {
    Diem d = {3, 4}, e;
    Diem *p = &d;
    e = d;                          // gán cả struct được
    p->x = 10;                      // giống (*p).x = 10
    cout << d.x << " " << e.x;
}
>>>
>> 10 3
Dùng dấu chấm với biến, dùng §->§ với con trỏ.
### union
Mọi thành phần của §union§ dùng **chung một vùng nhớ**, nên ghi vào thành phần này sẽ làm đổi thành phần kia. Kích thước bằng thành phần lớn nhất (có làm tròn căn lề).
@@pad
@must
- §sizeof(struct)§ thường **lớn hơn** tổng các thành phần vì có byte đệm. Quy tắc: mỗi thành phần bắt đầu ở địa chỉ chia hết cho cỡ của nó; tổng cỡ chia hết cho thành phần có yêu cầu lớn nhất.
- §struct { char Name[50]; double CPA; }§: 50 + 6 byte đệm + 8 = **64** (câu 30 đề 20241).
- §p->x§ là §(*p).x§. Viết §*p.x§ là sai vì dấu chấm ưu tiên hơn §*§.
- Gán struct bằng §=§ sẽ chép mọi thành phần, kể cả mảng bên trong. Nhưng **không so sánh** được bằng §==§.
- Truyền struct vào hàm là truyền bản sao, hàm không sửa được bản gốc.
- Trong §enum§, hai tên có thể trùng giá trị.
@adv
### Union và thứ tự byte
Máy thông thường là little endian: byte thấp nằm trước. Với §int§ là §0x12345678§, bộ nhớ lần lượt là §78 56 34 12§.
<<<
union U { char c; short s; int i; };
int main() {
    U u; u.i = 0x12345678;
    cout << hex << (int)u.c << " " << u.s << " " << dec << sizeof(U);
}
>>>
>> 78 5678 4
### Bit field
§struct { unsigned a:1; unsigned b:3; }§ quy định số bit từng trường. Trường 3 bit không dấu chỉ chứa 0 đến 7, gán 9 sẽ còn 1. Không lấy được địa chỉ §&§ của một bit field.
### Struct tự trỏ
§struct Node { int data; Node *next; };§ là nền tảng của danh sách liên kết. Bên trong chỉ được chứa **con trỏ** tới chính nó, không được chứa trực tiếp một §Node§.
@@trace Danh sách liên kết: thêm vào đầu
<<<
struct Node { int d; Node *next; };
int main() {
    Node *head = NULL;
    for (int i = 1; i <= 2; i++) {
        Node *n = new Node;
        n->d = i;
        n->next = head;
        head = n;
    }
    for (Node *p = head; p; p = p->next) cout << p->d;
}
>>>
3 | main: head=NULL | Danh sách rỗng.
6 | main: head=NULL; n=->A # heap: A={d:1,next:??} | Tạo nút đầu tiên.
7 | main: head=NULL; n=->A # heap: A={d:1,next:NULL} | next nhận giá trị cũ của head.
8 | main: head=->A; n=->A # heap: A={d:1,next:NULL} | head chỉ tới nút mới.
6 | main: head=->A; n=->B # heap: A={d:1,next:NULL}; B={d:2,next:??} | Vòng lặp thứ hai, tạo nút mới.
7 | main: head=->A; n=->B # heap: A={d:1,next:NULL}; B={d:2,next:->A} | Nút mới nối tới nút cũ.
8 | main: head=->B # heap: A={d:1,next:NULL}; B={d:2,next:->A} | head chuyển sang nút mới, danh sách là 2 → 1.
10 | main: head=->B; p=->A # heap: A={d:1,next:NULL}; B={d:2,next:->A} | Duyệt theo mũi tên next, thứ tự ngược với lúc thêm. | 21
@@end
@quiz
? (Đề 20241, câu 6) Cho biết kết quả:
<<<c
enum SpeedLevel { SPEED_ONE = 7, SPEED_TWO, SPEED_THREE };
enum SpeedLevel currentSpeed = SPEED_THREE;
printf("%d", currentSpeed);
>>>
= 9
- 7
- 8
- 2
! 7, 8, 9.
? (Đề 20241, câu 30) Cho biết kết quả:
<<<
typedef struct Student { char Name[50]; double CPA; } Student;
int main() { cout << sizeof(double) << sizeof(Student) << endl; }
>>>
= 864
- 858
- 450
- 454
! In liền "8" và "64". §double§ phải bắt đầu ở địa chỉ chia hết cho 8, nên sau 50 byte có 6 byte đệm: 56 + 8 = 64.
? Cho biết kết quả trên màn hình:
<<<
struct A { char c; int i; char d; };
struct B { char c; char d; int i; };
int main() { cout << sizeof(A) << " " << sizeof(B); }
>>>
= 12 8
- 6 6
- 8 8
- 12 12
! A: 1 + 3 đệm + 4 + 1 + 3 đệm = 12. B: 1 + 1 + 2 đệm + 4 = 8. Chỉ đổi thứ tự đã tiết kiệm được 4 byte.
? Cho biết kết quả trên màn hình:
<<<
struct P { int x, y; };
void f(P a) { a.x = 100; }
void g(P *a) { a->y = 100; }
int main() { P p = {1, 2}; f(p); g(&p); cout << p.x << " " << p.y; }
>>>
= 1 100
- 100 100
- 1 2
- 100 2
! f nhận bản sao, g nhận địa chỉ.
? Cho biết kết quả trên màn hình:
<<<c
enum M { A = 2, B, C = 2, D };
printf("%d %d", B, D);
>>>
= 3 3
- 3 5
- 1 3
- 3 4
! B = 3. C được đặt lại bằng 2 nên D = 3. Trùng giá trị là hợp lệ.
? Cho biết kết quả trên màn hình:
<<<
union U { int i; char c[8]; };
int main() { cout << sizeof(U); }
>>>
= 8
- 12
- 4
- 16
! Union lấy cỡ thành phần lớn nhất là 8, và 8 đã chia hết cho 4.
? Với §struct SV { int tuoi; }; SV s, *p = &s;§ cách viết nào **sai**?
= *p.tuoi = 20;
- p->tuoi = 20;
- (*p).tuoi = 20;
- s.tuoi = 20;
! Dấu chấm được tính trước §*§, nên trình biên dịch hiểu là §*(p.tuoi)§ và báo lỗi.
? Cho biết kết quả trên màn hình:
<<<
struct S { int a[2]; };
int main() { S x = {{1, 2}}, y = x; y.a[0] = 9; cout << x.a[0] << y.a[1]; }
>>>
= 12
- 92
- 91
- Báo lỗi
! Gán struct chép cả mảng bên trong nên hai biến độc lập.
`);

L(String.raw`
@lesson tep | Vào ra với tệp trong C | Con trỏ và hàm | Slide 4 (Input/Output)
@lead Luôn đủ ba bước: mở, đọc hoặc ghi, đóng. Bên trong tệp có một vị trí hiện tại, giống con trỏ soạn thảo, dịch dần theo mỗi lần đọc ghi.
@basic
### Khung chuẩn
<<<c
FILE *f = fopen("so.txt", "w");
if (f == NULL) return 1;          // mở thất bại
fprintf(f, "%d %d", 12, 30);
fclose(f);
f = fopen("so.txt", "r");
int a, b;
fscanf(f, "%d %d", &a, &b);
fclose(f);
printf("%d", a + b);
>>>
>> 42
### Chế độ mở
| Chế độ | Đọc / ghi | Tệp chưa có | Tệp đã có
| §r§ | đọc | lỗi, trả §NULL§ | giữ nguyên
| §w§ | ghi | tạo mới | **xóa sạch**
| §a§ | ghi thêm | tạo mới | ghi vào cuối
| §r+§ | đọc và ghi | lỗi | giữ nguyên
| §w+§ | đọc và ghi | tạo mới | **xóa sạch**
| §a+§ | đọc và ghi thêm | tạo mới | ghi vào cuối
Thêm §b§ (§rb§, §wb§) để làm việc ở dạng nhị phân.
### Các hàm đọc ghi
| Đơn vị | Đọc | Ghi
| Ký tự | §fgetc(f)§ | §fputc(c, f)§
| Dòng | §fgets(s, n, f)§ | §fputs(s, f)§
| Có định dạng | §fscanf(f, …)§ | §fprintf(f, …)§
| Khối nhị phân | §fread(p, size, count, f)§ | §fwrite(p, size, count, f)§
@@trace Vị trí trong tệp và fseek
<<<c
int main() {
    FILE *f = fopen("t.txt", "w+");
    fputs("ABCDEF", f);
    fseek(f, 2, SEEK_SET);
    fputc('x', f);
    rewind(f);
    char s[10];
    fgets(s, 10, f);
    printf("%s", s);
    fclose(f);
}
>>>
2 | vị trí: f=->t[0] # tệp: t=[EOF] | w+ tạo tệp rỗng, vị trí ở đầu.
3 | vị trí: f=->t[6] # tệp: t=[A,B,C,D,E,F,EOF] | Ghi 6 ký tự, vị trí dịch tới cuối.
4 | vị trí: f=->t[2] # tệp: t=[A,B,C,D,E,F,EOF] | Nhảy tới vị trí 2 tính từ đầu tệp.
5 | vị trí: f=->t[3] # tệp: t=[A,B,x,D,E,F,EOF] | Ghi đè chữ C, không chèn thêm. Vị trí dịch thêm 1.
6 | vị trí: f=->t[0] # tệp: t=[A,B,x,D,E,F,EOF] | Quay về đầu tệp.
8 | vị trí: f=->t[6] # tệp: t=[A,B,x,D,E,F,EOF] | Đọc một dòng vào s.
9 | = | In nội dung vừa đọc. | ABxDEF
@@end
@must
- Luôn kiểm tra §fopen§ có trả về §NULL§ không, và luôn §fclose§.
- §"w"§ xóa sạch dữ liệu cũ; muốn thêm vào cuối dùng §"a"§.
- §fseek(f, offset, gốc)§ với gốc §SEEK_SET§ = 0 (đầu), §SEEK_CUR§ = 1 (hiện tại), §SEEK_END§ = 2 (cuối).
- Ghi ở giữa tệp là **ghi đè**, không chèn.
- §fgets§ giữ lại ký tự xuống dòng; dừng khi đủ n − 1 ký tự hoặc hết dòng.
- §feof(f)§ chỉ đúng **sau khi** một lần đọc đã thất bại, nên §while (!feof(f))§ thường xử lý thừa một lần. Nên viết §while (fscanf(f, "%d", &x) == 1)§.
@adv
### Tính kích thước tệp
<<<c
FILE *f = fopen("k.txt", "wb");
fputs("Bach Khoa", f);
fseek(f, 0, SEEK_END);
printf("%ld", ftell(f));
fclose(f);
>>>
>> 9
### Ghi nhị phân cả struct
§fwrite(&sv, sizeof(sv), 1, f)§ ghi nguyên các byte trong bộ nhớ: nhanh, gọn, nhưng không đọc được bằng mắt. Nếu struct chứa con trỏ thì chỉ địa chỉ được ghi, dữ liệu thật sẽ mất.
### Đọc ghi trên chuỗi và luồng chuẩn
- §sprintf(buf, "%d-%d", a, b)§ ghi vào chuỗi, §sscanf(buf, …)§ đọc từ chuỗi.
- §stdin§, §stdout§, §stderr§ cũng là §FILE*§: §fprintf(stdout, …)§ giống §printf§.
- Chuyển hướng trên dòng lệnh: §ct < vao.txt > ra.txt§, dùng §>>§ để ghi nối.
@quiz
? Mở tệp đã có dữ liệu bằng §fopen("a.txt", "w")§ thì chuyện gì xảy ra?
= Nội dung cũ bị xóa sạch
- Dữ liệu mới ghi vào cuối tệp
- Hàm trả về NULL
- Dữ liệu cũ được giữ, ghi đè từ đầu
! Muốn giữ dữ liệu cũ thì dùng §"a"§ để ghi thêm hoặc §"r+"§ để sửa.
? Hàm nào đưa vị trí về đầu tệp?
= rewind(f)
- ftell(f)
- fseek(f, 0, SEEK_END)
- feof(f)
! §rewind(f)§ tương đương §fseek(f, 0, SEEK_SET)§.
? Sau đoạn mã, tệp chứa gì?
<<<c
FILE *fp = fopen("file.txt", "w+");
fputs("This is Java Programming", fp);
fseek(fp, 7, SEEK_SET);
fputs(" C  ", fp);
fclose(fp);
>>>
% fp=fopen("file.txt","r"); char s[99]; fgets(s,99,fp); for(char*p=s;*p;p++) putchar(*p==' '?'_':*p);
= This_is_C__a_Programming
- This_is_C_Java_Programming
- This_is_C_Programming
- _C__
! (Dấu gạch dưới thay cho dấu cách.) Vị trí 7 là dấu cách trước "Java". Bốn ký tự " C␣␣" ghi đè lên " Jav", chữ "a" còn sót lại.
? Mở một tệp **không tồn tại** với chế độ §"r"§ thì §fopen§:
= trả về NULL
- tạo tệp mới rỗng
- báo lỗi biên dịch
- trả về -1
! Chỉ các chế độ w và a mới tạo tệp mới.
? Cho biết kết quả trên màn hình:
<<<c
char b[20]; int x, y;
sprintf(b, "%d %d", 7, 35);
sscanf(b, "%d %d", &x, &y);
printf("%d", y / x);
>>>
= 5
- 7
- 35
- 735
! §sprintf§ ghi "7 35" vào chuỗi, §sscanf§ đọc lại hai số. 35 / 7 = 5.
? §fseek(f, -10, SEEK_END)§ làm gì?
= Tới vị trí cách cuối tệp 10 byte về phía trước
- Tới byte thứ 10 từ đầu tệp
- Lùi 10 byte từ vị trí hiện tại
- Lỗi vì offset âm
! Offset âm hợp lệ với §SEEK_END§ và §SEEK_CUR§.
? Để ghi mảng §int a[10]§ dạng nhị phân, lệnh nào đúng?
= fwrite(a, sizeof(int), 10, f);
- fwrite(f, sizeof(int), 10, a);
- fprintf(f, "%d", a);
- fwrite(&f, 10, a);
! Thứ tự là: địa chỉ dữ liệu, cỡ một phần tử, số phần tử, tệp.
? Cho biết kết quả trên màn hình:
<<<c
FILE *f = fopen("d.txt", "w");
fputs("Ha", f); fclose(f);
f = fopen("d.txt", "a");
fputs("Noi", f);
printf("%ld", ftell(f)); fclose(f);
>>>
= 5
- 3
- 2
- 0
! Chế độ §"a"§ ghi nối vào cuối: tệp thành "HaNoi" gồm 5 byte, và vị trí hiện tại nằm sau byte cuối.
`);
