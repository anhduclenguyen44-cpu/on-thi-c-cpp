// Bài 14–20: C++
L(String.raw`
@lesson cpp-moi | C++ có gì mới so với C | C++ và hướng đối tượng | Slide 5.1, 5.3 (overloading, default parameter)
@lead Tham chiếu, §cout§, nạp chồng hàm, tham số mặc định. Đây là phần ngắn nhưng câu nào cũng có thể vào đề.
@basic
### Nhập xuất và namespace
<<<cx
#include <iostream>
#include <string>
using namespace std;          // nếu không, phải viết std::cout
int n; string ten;
cin >> n >> ten;              // không cần & và không cần định dạng
cout << "n = " << n << endl;  // endl: xuống dòng và đẩy bộ đệm
getline(cin, ten);            // đọc cả dòng
>>>
Các điểm mới khác: kiểu §bool§ (§true§ in ra là 1), khai báo biến ở bất cứ đâu, chú thích §//§, §new§ và §delete§, kiểu §string§.
### Tham chiếu
Tham chiếu là **tên gọi khác** của một biến đã có. Nó phải được gắn ngay khi khai báo và không thể chuyển sang biến khác.
@@trace Tham chiếu là bí danh
<<<
int main() {
    int a = 10, b = 5;
    int &r = a;
    r = 20;
    r = b;
    b = 7;
    cout << a << " " << b << " " << r;
}
>>>
2 | main: a=10; b=5 | Hai biến thường.
3 | main: a=10; b=5; r=@a | r không có ô nhớ riêng để ta nhìn thấy, nó là tên thứ hai của a.
4 | main: a=20; b=5; r=@a | Gán cho r là gán cho a.
5 | main: a=5; b=5; r=@a | Bẫy: đây là chép giá trị b vào a, KHÔNG phải chuyển r sang b.
6 | main: a=5; b=7; r=@a | b đổi, a và r không liên quan.
7 | = | r và a luôn bằng nhau. | 5 7 5
@@end
### Nạp chồng hàm
Nhiều hàm có thể cùng tên nếu **danh sách tham số khác nhau** (số lượng hoặc kiểu). Chỉ khác kiểu trả về thì **không** được.
### Tham số mặc định
<<<
void in(int a, int b = 5, int c = 9) { cout << a << b << c << " "; }
int main() { in(1); in(1, 2); in(1, 2, 3); }
>>>
>> 159 129 123
Các tham số mặc định phải nằm **dồn về bên phải**.
@must
| | Con trỏ §int *p§ | Tham chiếu §int &r§
| Phải khởi tạo ngay | không | có
| Đổi sang biến khác | được | không
| Có thể là NULL | có | không
| Truy cập giá trị | §*p§ | §r§
- §void f(int a)§ và §void f(int a, int b = 5)§ cùng tồn tại được, nhưng gọi §f(5)§ là **lỗi mơ hồ** (câu 18 đề 20241).
- Lỗi mơ hồ chỉ xảy ra khi **gọi**; gọi §f(5, 6)§ vẫn chạy.
- Mảng động: §new int[n]§ và §delete[]§. Kiểu chuỗi của C++ là §string§ viết thường, không phải §String§.
- §const int &x§ nhận được cả hằng số như §f(5)§, còn §int &x§ thì không.
@adv
### Trình biên dịch chọn hàm nào
Thứ tự ưu tiên: khớp chính xác → nâng kiểu (§char§ thành §int§, §float§ thành §double§) → chuyển kiểu khác (§int§ thành §double§…). Nếu hai hàm ngang nhau ở mức tốt nhất thì báo lỗi mơ hồ.
<<<
void f(int) { cout << "int "; }
void f(double) { cout << "double "; }
int main() { f('a'); f(2.5f); f(3); }
>>>
>> int double int
Nếu gọi §f(5L)§ với số §long§ thì cả hai đều cần chuyển kiểu, thành ra mơ hồ.
### Hàm inline thay macro
§inline int sqr(int x) { return x * x; }§ tính đúng §sqr(2+3)§ = 25, trong khi macro thiếu ngoặc cho 11.
### Namespace tự định nghĩa
<<<
namespace A { int x = 1; }
namespace B { int x = 2; }
int main() { using namespace A; cout << x << B::x; }
>>>
>> 12
@quiz
? (Đề 20241, câu 5) Cho biết kết quả đoạn chương trình:
<<<
int main() { int p = 10; int& q = p;
  q = 20; cout << "p=" << p << " ";
  p = 30; cout << "q=" << q << endl;
  return 0; }
>>>
= p=20 q=30
- p=30 q=30
- p=20 q=20
- p=10 q=30
! q và p là một. Lần in đầu p là 20, lần sau q là 30.
? (Đề 20241, câu 18) Cho biết kết quả:
<<<e
void myPrint(int a) { cout << a << " "; }
void myPrint(int a, int b=5) { cout << a << " " << b; }
int main() { myPrint(5); return 0; }
>>>
= Báo lỗi
- 5
- 5 5
- 5 5 5
! Cả hai hàm đều khớp với §myPrint(5)§ nên trình biên dịch không chọn được.
? (Đề 20241, câu 33) Kiểu dữ liệu nào dùng để tạo biến lưu chuỗi ký tự trong C++?
= string
- text
- Mystring
- String
! C++ phân biệt hoa thường, kiểu chuẩn là §string§.
? Khai báo nào **sai**?
= void f(int a = 1, int b);
- void f(int a, int b = 1);
- void f(int a = 1, int b = 2);
- void f(int, int = 3);
! Sau một tham số có mặc định thì mọi tham số bên phải cũng phải có mặc định.
? Cho biết kết quả trên màn hình:
<<<
int main() { int x = 1, y = 2; int &r = x;
  r = y; r++; cout << x << y; }
>>>
= 32
- 13
- 22
- 33
! §r = y§ chép 2 vào x, §r++§ làm x = 3. y vẫn là 2.
? Cho biết kết quả trên màn hình:
<<<
void f(int x) { cout << "I"; }
void f(double x) { cout << "D"; }
void f(char x) { cout << "C"; }
int main() { f('a'); f(1.5f); f('a' + 1); }
>>>
= CDI
- CDC
- IDI
- Báo lỗi
! 'a' khớp §char§. §float§ được nâng lên §double§. §'a' + 1§ có kiểu §int§.
? Lệnh nào **sai** khi biên dịch?
= int &r = 5;
- const int &r = 5;
- int x = 5; int &r = x;
- int x = 5; const int &r = x;
! Tham chiếu thường phải gắn với một biến. Tham chiếu §const§ mới nhận được hằng số.
? Hai hàm nào **không** thể cùng tồn tại?
= int f(int a); và double f(int a);
- int f(int a); và int f(double a);
- int f(int a); và int f(int a, int b);
- int f(int a); và int f(int *a);
! Chỉ khác kiểu trả về thì không phân biệt được khi gọi.
`);

L(String.raw`
@lesson lop | Lớp, hàm tạo và hàm hủy | C++ và hướng đối tượng | Slide 5.3 (Constructors, Destructor)
@lead Câu hỏi quen thuộc nhất: chương trình in ra thứ tự các hàm tạo, hàm hủy nào. Quy tắc chỉ có một: tạo trước thì hủy sau.
@basic
### Định nghĩa lớp
<<<
class Circle {
private:                      // mặc định của class là private
    double r;
public:
    Circle(double rr = 1) { r = rr; }        // hàm tạo
    double area() const { return 3 * r * r; }
    void setR(double r) { this->r = r; }     // this phân biệt với tham số
};
int main() {
    Circle a, b(2);
    Circle *p = &b;
    p->setR(3);
    cout << a.area() << " " << b.area();
}
>>>
>> 3 27
- §private§: chỉ trong lớp (và bạn của lớp). §protected§: thêm lớp con. §public§: mọi nơi.
- Khác nhau duy nhất giữa §struct§ và §class§ trong C++: §struct§ mặc định là §public§.
### Hàm tạo
Cùng tên lớp, không có kiểu trả về, tự chạy khi đối tượng ra đời. Có thể nạp chồng nhiều hàm tạo.
Nếu bạn không viết hàm tạo nào, trình biên dịch cho sẵn một hàm tạo rỗng. **Đã viết ít nhất một** thì hàm tạo rỗng đó không còn nữa.
### Danh sách khởi tạo
§Rect(int w, int h) : w(w), h(h) { }§ gán giá trị cho thành phần trước khi vào thân hàm. Bắt buộc dùng với thành phần §const§, tham chiếu, hoặc lớp cha không có hàm tạo rỗng.
### Hàm hủy
§~TenLop()§, không tham số, mỗi lớp chỉ có một. Tự chạy khi đối tượng ra khỏi phạm vi hoặc khi §delete§.
@@trace Thứ tự tạo và hủy
<<<
class X { int id;
public:
    X(int i) : id(i) { cout << id; }
    ~X() { cout << "~" << id; }
};
int main() {
    X a(1);
    {
        X b(2), c(3);
    }
    X d(4);
    X *p = new X(5);
}
>>>
7 | main: a={id:1} | Hàm tạo của a chạy. | 1
9 | main: a={id:1}; b={id:2}; c={id:3} | b rồi c được tạo trong khối con. | 23
10 | main: a={id:1}; b=†; c=† | Hết khối: hủy ngược thứ tự tạo, c trước b. | ~3~2
11 | main: a={id:1}; d={id:4} | Tạo d. | 4
12 | main: a={id:1}; d={id:4}; p=->o # heap: o={id:5} | new gọi hàm tạo cho đối tượng trên heap. | 5
13 | main: a=†; d=†; p=†  # heap: o={id:5} | Hết main: hủy d rồi a. Đối tượng 5 không ai delete nên hàm hủy không chạy: rò rỉ bộ nhớ. | ~4~1
@@end
@must
- Hủy **ngược** thứ tự tạo, theo từng khối §{ }§. Hết khối con thì hủy ngay các đối tượng của khối đó.
- Khai báo con trỏ §X *p;§ **không** tạo đối tượng. §X a[3];§ tạo 3 đối tượng. §X &r = a;§ không tạo.
- Đối tượng tạo bằng §new§ chỉ bị hủy khi §delete§.
- §X a();§ là khai báo **hàm**, không phải đối tượng. Phải viết §X a;§.
- Truyền đối tượng theo **tham trị** gọi hàm tạo sao chép, hết hàm thì hủy bản sao. Truyền §const X&§ thì không.
- §X b = a;§ và §X b(a);§ gọi **hàm tạo sao chép**; còn §b = a;§ (b đã có) gọi toán tử gán.
@adv
### Hàm tạo sao chép và sao chép nông
Khi lớp có thành phần con trỏ, bản sao mặc định chỉ chép **địa chỉ**, thành ra hai đối tượng dùng chung một vùng nhớ. Sửa bên này hỏng bên kia, và khi hủy sẽ giải phóng hai lần.
@@trace Sao chép nông
<<<
class HD { public: int *a;
    HD(int x) { a = new int[2]; a[0] = a[1] = x; }
};
int main() {
    HD c1(3);
    HD c2(c1);
    c2.a[0] = 9;
    cout << c1.a[0];
}
>>>
5 | main: c1={a:->h} # heap: h=[3,3] | c1 xin một mảng trên heap.
6 | main: c1={a:->h}; c2={a:->h} # heap: h=[3,3] | Bản sao mặc định chỉ chép mũi tên. Không có mảng thứ hai.
7 | main: c1={a:->h}; c2={a:->h} # heap: h=[9,3] | Sửa qua c2…
8 | = | …c1 cũng bị đổi. | 9
@@end
Cách chữa: tự viết hàm tạo sao chép để cấp vùng nhớ mới (sao chép sâu). Quy tắc bộ ba: đã cần viết một trong ba thứ **hàm hủy, hàm tạo sao chép, toán tử gán** thì nên viết cả ba.
<<<
class HD { int n; int *a;
public:
    HD(int x) : n(x), a(new int[x]()) {}
    HD(const HD &h) : n(h.n), a(new int[h.n]) {       // sao chép sâu
        for (int i = 0; i < n; i++) a[i] = h.a[i];
    }
    ~HD() { delete[] a; }
    int &at(int i) { return a[i]; }
};
int main() { HD c1(3); HD c2(c1); c2.at(0) = 9; cout << c1.at(0) << c2.at(0); }
>>>
>> 09
### Hàm tạo chuyển kiểu và explicit
Hàm tạo một tham số cho phép tự chuyển kiểu: §Circle c = 5;§ hoặc gọi §f(5)§ khi f cần §Circle§. Thêm §explicit§ phía trước để cấm việc này.
### Thứ tự khởi tạo thành phần
Thành phần được khởi tạo theo thứ tự **khai báo trong lớp**, không theo thứ tự viết trong danh sách khởi tạo.
@quiz
? (Đề 20241, câu 4) Cho biết kết quả:
<<<
class X {
public: X() { cout << "1"; }
  ~X() { cout << "0"; } };
int main() { X a, b;
  { X c, d; } X e, f; }
>>>
= 111100110000
- 111111000000
- 110011001100
- 000000111111
! Tạo a, b, c, d (1111), hết khối hủy d, c (00), tạo e, f (11), cuối main hủy bốn đối tượng (0000).
? (Đề 20241, câu 23) c1 và c2 hiển thị thế nào?
<<<
class Color { int _r, _g, _b;
public:
  Color(int r=0, int g=0, int b=0) { _r=r; _g=g; _b=b; }
  void display() { cout << "(" << _r << "," << _g << "," << _b << ")"; } };
int main() { Color c1(255), c2(255, 255);
  c1.display(); c2.display(); }
>>>
= (255,0,0)(255,255,0)
- (0,0,0)(255,255,0)
- (255,0,0)(0,255,0)
- (0,0,0)(0,0,0)
! Tham số thực gán từ trái sang, phần thiếu lấy giá trị mặc định 0.
? Cho biết kết quả trên màn hình:
<<<
class A { public:
  A() { cout << "T"; }
  A(const A&) { cout << "C"; }
  ~A() { cout << "H"; } };
void f(A x) { }
int main() { A a; f(a); cout << "|"; }
>>>
= TCH|H
- TTH|H
- T|H
- TC|HH
! Tạo a (T). Truyền tham trị gọi hàm tạo sao chép (C), hết f thì hủy bản sao (H). Cuối main hủy a.
? Cho biết kết quả trên màn hình:
<<<
class A { public: A() { cout << "A"; } ~A() { cout << "~"; } };
int main() { A *p; A *q = new A[2]; A &r = q[0]; delete[] q; }
>>>
= AA~~
- AAA~~
- AAAA~~~~
- AA~
! p chỉ là con trỏ, r chỉ là tham chiếu. Chỉ có 2 đối tượng được tạo và §delete[]§ hủy cả hai.
? Đoạn mã sau cho kết quả gì?
<<<e
class P { int x; public: P(int a) { x = a; } };
int main() { P a(3); P b; cout << "OK"; }
>>>
= Báo lỗi vì lớp P không có hàm tạo không tham số
- OK
- Không in gì
- b.x bằng 0 và in OK
! Đã tự viết một hàm tạo thì hàm tạo rỗng mặc định không còn.
? Dòng nào gọi **toán tử gán** chứ không phải hàm tạo sao chép? (A a, b; đã có)
= b = a;
- A c = a;
- A c(a);
- void f(A x); f(a);
! b đã tồn tại từ trước nên là phép gán. Ba trường hợp kia đều tạo đối tượng mới.
? Cho biết kết quả trên màn hình:
<<<
class T { int a, b;
public: T(int x) : b(x), a(x + 1) {}
  void in() { cout << a << b; } };
int main() { T t(1); t.in(); }
>>>
= 21
- 12
- 11
- Báo lỗi
! a = x + 1 = 2, b = x = 1. Thứ tự khởi tạo là a rồi b, nhưng ở đây hai giá trị không phụ thuộc nhau.
? Trong hàm thành viên, §this§ là gì?
= Con trỏ tới đối tượng đang gọi hàm
- Tham chiếu tới lớp
- Bản sao của đối tượng
- Con trỏ tới lớp cha
! Vì là con trỏ nên viết §this->x§ hoặc §(*this).x§.
`);

L(String.raw`
@lesson toan-tu-lop | static, const, friend và nạp chồng toán tử | C++ và hướng đối tượng | Slide 5.3 (Methods, Operator overloading)
@lead Phần này quyết định câu nào "chạy được" và câu nào "báo lỗi". Nắm chắc ai được truy cập cái gì là đủ.
@basic
### Thành phần static
Thuộc về **cả lớp**, chỉ có một bản dùng chung cho mọi đối tượng. Phải định nghĩa bên ngoài lớp.
@@trace Đếm số đối tượng đang sống
<<<
class C { public:
    static int count;
    C() { count++; }
    ~C() { count--; }
};
int C::count = 0;
int main() {
    C a, b;
    C *p = new C;
    cout << C::count;
    { C t; cout << a.count; }
    delete p;
    cout << b.count;
}
>>>
6 | lớp C: C::count=0 | Biến static có mặt trước cả main.
8 | lớp C: C::count=2 # main: a={}; b={} | Hai hàm tạo cùng tăng một biến chung. Trong a và b không hề có count.
9 | lớp C: C::count=3 # main: a={}; b={}; p=->o # heap: o={} | Đối tượng trên heap cũng được đếm.
10 | = | Truy cập qua tên lớp. | 3
11 | lớp C: C::count=4 # main: a={}; b={}; p=->o; t={} # heap: o={} | Tạo t. a.count cũng chính là C::count. | 4
12 | lớp C: C::count=2 # main: a={}; b={}; p=->o # heap: o=† | t đã hủy khi hết khối, rồi đối tượng heap bị delete.
13 | = | Còn a và b. | 2
@@end
### Hàm thành viên const
Thêm §const§ sau danh sách tham số: §double area() const§. Hàm này hứa không sửa thành phần của đối tượng. Đối tượng §const§ **chỉ gọi được** hàm §const§.
### friend
Hàm hoặc lớp được khai báo §friend§ có thể truy cập thành phần §private§. Hàm bạn **không phải** hàm thành viên, nên không có §this§ và gọi như hàm thường.
### Nạp chồng toán tử
Toán tử là một hàm tên §operator§ cộng ký hiệu. Viết trong lớp thì toán hạng trái là chính đối tượng.
<<<
class Vec { int x, y;
public:
    Vec(int a = 0, int b = 0) : x(a), y(b) {}
    Vec operator+(const Vec &v) const { return Vec(x + v.x, y + v.y); }
    Vec operator-() const { return Vec(-x, -y); }
    bool operator==(const Vec &v) const { return x == v.x && y == v.y; }
    friend ostream &operator<<(ostream &o, const Vec &v) {
        return o << "(" << v.x << "," << v.y << ")";
    }
};
int main() {
    Vec a(1, 2), b(3, 4);
    cout << a + b << -a << (a == b);
}
>>>
>> (4,6)(-1,-2)0
@must
- Hàm §static§ không có §this§ nên **không truy cập được** thành phần thường.
- §a + b§ là §a.operator+(b)§ nếu viết trong lớp, là §operator+(a, b)§ nếu viết ngoài.
- Một ngôi viết trong lớp: 0 tham số. Hai ngôi viết trong lớp: 1 tham số.
- §operator<<§ với §cout§ phải là hàm ngoài lớp (thường là §friend§) vì toán hạng trái là §ostream§. Trả về §ostream&§ để xuất nối tiếp.
- §++x§ là §operator++()§; §x++§ là §operator++(int)§, tham số §int§ chỉ để phân biệt.
- Bắt buộc viết trong lớp: §=§, §[]§, §()§, §->§, toán tử chuyển kiểu.
- Không nạp chồng được: §.§ §::§ §?:§ §sizeof§ §.*§. Không đổi được độ ưu tiên.
@adv
### Tăng trước, tăng sau viết chuẩn
<<<
class Dem { int i;
public:
    Dem(int k = 0) : i(k) {}
    Dem &operator++() { ++i; return *this; }              // ++x
    Dem operator++(int) { Dem cu = *this; ++i; return cu; }  // x++
    int get() const { return i; }
};
int main() { Dem x(5); cout << (x++).get() << (++x).get(); }
>>>
>> 57
### Toán tử gán cho lớp có con trỏ
Bốn việc theo thứ tự: kiểm tra tự gán §if (this != &h)§, giải phóng vùng cũ, cấp vùng mới rồi chép, trả về §*this§ để dùng được §a = b = c§.
### Toán tử chuyển kiểu và chỉ số
<<<
class Frac { int a, b;
public:
    Frac(int x, int y) : a(x), b(y) {}
    operator double() const { return (double)a / b; }   // không ghi kiểu trả về
    int &operator[](int i) { return i == 0 ? a : b; }   // trả tham chiếu để gán được
};
int main() { Frac f(4, 5); f[0] = 3; double d = f + 1.2; cout << d; }
>>>
>> 1.8
@quiz
? (Đề 20241, câu 13) Cho biết kết quả:
<<<
class Point { float _x, _y;
public:
  Point(float x=0, float y=0) { _x=x; _y=y; }
  friend float distanceP2P(Point p, Point q); };
float distanceP2P(Point p, Point q) { return sqrt((p._x-q._x)*(p._x-q._x) + (p._y-q._y)*(p._y-q._y)); }
int main() { Point p1; Point p2(10);
  cout << "Khoang cach= " << distanceP2P(p1, p2) << endl; return 0; }
>>>
= Khoang cach= 10
- Khoang cach= 0
- Khoang cach= 100
- Báo lỗi do gọi hàm không chính xác
! p1 = (0,0), p2 = (10,0). Hàm bạn đọc được thành phần private, căn của 100 là 10.
? Cho biết kết quả trên màn hình:
<<<
class C { public: static int n; C() { n++; } ~C() { n--; } };
int C::n = 0;
int main() { C a, b[3]; { C c; } cout << C::n; }
>>>
= 4
- 5
- 2
- 0
! a và mảng 3 phần tử là 4. c đã hủy trước khi in.
? Cho biết kết quả khi biên dịch:
<<<e
class A { int x; public: A() : x(1) {}
  void set(int v) { x = v; }
  int get() const { return x; } };
int main() { const A a; cout << a.get(); a.set(5); }
>>>
= Báo lỗi ở a.set(5)
- 1
- Báo lỗi ở a.get()
- 5
! Đối tượng §const§ chỉ gọi được hàm §const§.
? Cho biết kết quả trên màn hình:
<<<
class N { int v; public: N(int a) : v(a) {}
  N operator+(const N &o) { return N(v * o.v); }
  void in() { cout << v; } };
int main() { N a(3), b(4); (a + b).in(); }
>>>
= 12
- 7
- 34
- Báo lỗi
! Toán tử làm đúng những gì được viết. Ở đây dấu + được định nghĩa là phép nhân.
? Toán tử nào **không thể** nạp chồng?
= ::
- []
- ()
- ==
! Ngoài §::§ còn có §.§, §.*§, §?:§ và §sizeof§.
? Trong lớp §Vec§, nguyên mẫu nào là của toán tử **tăng sau** §v++§?
= Vec operator++(int);
- Vec& operator++();
- Vec operator++(Vec v);
- Vec operator+(int);
! Tham số §int§ giả để phân biệt với tăng trước.
? Vì sao §static int f() { return x; }§ báo lỗi nếu §x§ là thành phần thường?
= Hàm static không có con trỏ this nên không biết x của đối tượng nào
- Hàm static phải có kiểu void
- Hàm static không được trả về giá trị
- x phải là public
! Muốn dùng, x cũng phải là §static§, hoặc truyền đối tượng vào làm tham số.
? Cho biết kết quả trên màn hình:
<<<
class A { int x; public: A(int a) : x(a) {}
  A& add(int k) { x += k; return *this; }
  int get() { return x; } };
int main() { A a(1); a.add(2).add(3); cout << a.get(); }
>>>
= 6
- 3
- 4
- 1
! §return *this§ kiểu tham chiếu nên cả hai lần cộng đều vào đúng a. Nếu trả về §A§ thì lần cộng thứ hai rơi vào bản sao, kết quả là 3.
`);

L(String.raw`
@lesson ke-thua | Kế thừa | C++ và hướng đối tượng | Slide 6.1, 6.3
@lead Lớp con chứa trọn một đối tượng lớp cha bên trong. Vì thế cha luôn được tạo trước, hủy sau.
@basic
### Cú pháp
<<<
class A { int a;
public:
    A(int x) : a(x) {}
    void print() { cout << a << " "; }
};
class B : public A { int b;
public:
    B(int x, int y) : A(x), b(y * 2) {}      // gọi hàm tạo của cha
    void print() { A::print(); cout << b; }  // gọi bản của cha bằng A::
};
int main() { B b(2, 3); b.print(); }
>>>
>> 2 6
Lớp con có mọi thành phần của cha, kể cả §private§, nhưng **không truy cập trực tiếp** được phần §private§ đó.
### Hàm tạo và hàm hủy
Hàm tạo của cha chạy trước, rồi đến con. Hàm hủy thì ngược lại. Nếu không gọi rõ trong danh sách khởi tạo, hàm tạo **không tham số** của cha sẽ được gọi; cha không có hàm đó thì báo lỗi.
@@trace Thứ tự tạo và hủy khi kế thừa
<<<
class A { public:
    A() { cout << "A"; }
    ~A() { cout << "a"; }
};
class B : public A { public:
    B() { cout << "B"; }
    ~B() { cout << "b"; }
};
int main() {
    B x;
    A y;
}
>>>
2 | main: x={phần A:✓} | Tạo x: phần A bên trong được dựng trước. | A
6 | main: x={phần A:✓,phần B:✓} | Rồi mới đến thân hàm tạo của B. | B
11 | main: x={phần A:✓,phần B:✓}; y={phần A:✓} | Tạo y kiểu A. | A
3 | main: x={phần A:✓,phần B:✓}; y=† | Hết main: y tạo sau nên hủy trước. | a
7 | main: x={phần A:✓,phần B:†}; y=† | Hủy x: hàm hủy của B chạy trước… | b
3 | main: x=†; y=† | …rồi tới hàm hủy của A. | a
@@end
### Ba kiểu kế thừa
Kiểu kế thừa quyết định thành phần của cha trở thành gì trong lớp con.
@@access
@must
- §private§ của cha: lớp con **không bao giờ** truy cập trực tiếp, dù kế thừa kiểu gì. Phải qua hàm §public§ hoặc §protected§.
- §class B : A§ (không ghi gì) là kế thừa **private**. Với §struct§ thì mặc định là public.
- Hàm cùng tên ở lớp con **che** mọi hàm cùng tên của cha, kể cả khác tham số. Gọi bản của cha bằng §A::print()§.
- Con trỏ hoặc tham chiếu kiểu cha **trỏ được** tới đối tượng con; chiều ngược lại phải ép kiểu và không an toàn.
- Qua con trỏ kiểu cha chỉ **nhìn thấy** thành phần của cha.
- Hàm tạo, hàm hủy, toán tử gán không được kế thừa theo cách thông thường.
@adv
### Cắt đối tượng (slicing)
§A a = b;§ với b kiểu B chỉ chép phần A, phần riêng của B bị cắt mất. Dùng con trỏ hoặc tham chiếu thì không bị cắt.
### Có thành phần là đối tượng
Thứ tự đầy đủ khi tạo: **lớp cha → các thành phần (theo thứ tự khai báo) → thân hàm tạo**. Khi hủy thì ngược lại hoàn toàn.
<<<
struct M { M() { cout << "M"; } ~M() { cout << "m"; } };
struct A { A() { cout << "A"; } ~A() { cout << "a"; } };
struct B : A { M m; B() { cout << "B"; } ~B() { cout << "b"; } };
int main() { B x; }
>>>
>> AMBbma
### Đa kế thừa và lớp cơ sở ảo
Nếu B và C cùng kế thừa A, còn D kế thừa cả B lẫn C, thì D có **hai** bản của A, và §d.a§ là lỗi mơ hồ. Chữa bằng §class B : virtual public A§ và tương tự với C: khi đó D chỉ còn một phần A.
<<<
struct A { A() { cout << "A"; } };
struct B : virtual A { B() { cout << "B"; } };
struct C : virtual A { C() { cout << "C"; } };
struct D : B, C { D() { cout << "D"; } };
int main() { D d; }
>>>
>> ABCD
### Kế thừa hay chứa trong
"Là một" thì kế thừa (Worker là một Employee). "Có một" thì để làm thành phần (Car có Engine).
@quiz
? (Đề 20241, câu 15) Cho biết kết quả:
<<<
class A { int a;
public:
  A(int _a) : a(_a) {}
  void print() { cout << a << "\t"; } };
class B : public A { int b;
public:
  B(int _a, int _b) : A(_a), b(_b * 2) { }
  void print() { A::print(); cout << b; } };
int main() { B b(2, 3); b.print(); }
>>>
= 2 6
- 4 6
- 2 5
- 5 8
! Phần A nhận 2, b = 3·2 = 6.
? Cho biết kết quả trên màn hình:
<<<
class A { public: A() { cout << "1"; } A(int x) { cout << "2"; } };
class B : public A { public: B() { cout << "3"; } B(int x) { cout << "4"; } };
int main() { B a; B b(5); }
>>>
= 1314
- 1324
- 34
- 3142
! §B(int x)§ không gọi rõ hàm tạo của A nên vẫn dùng §A()§. Muốn in 2 phải viết §B(int x) : A(x)§.
? Cho biết kết quả khi biên dịch và chạy:
<<<e
class A { int x; public: A() : x(5) {} };
class B : public A { public: void in() { cout << x; } };
int main() { B b; b.in(); }
>>>
= Báo lỗi
- 5
- 0
- Giá trị không xác định
! x là §private§ của A. Đổi thành §protected§ thì B mới đọc được.
? Kế thừa §protected§, thành phần §public§ của cha trở thành gì trong lớp con?
= protected
- public
- private
- không truy cập được
! Mức truy cập mới là mức chặt hơn giữa mức cũ và kiểu kế thừa.
? Cho biết kết quả trên màn hình:
<<<
struct A { ~A() { cout << "a"; } };
struct B : A { ~B() { cout << "b"; } };
struct C : B { ~C() { cout << "c"; } };
int main() { C x; cout << "|"; }
>>>
= |cba
- |abc
- |c
- cba|
! Hủy từ lớp con lên lớp cha, sau khi các lệnh trong main đã chạy.
? Cho biết kết quả khi biên dịch:
<<<e
class A { public: void f(int x) { cout << x; } };
class B : public A { public: void f() { cout << "B"; } };
int main() { B b; b.f(3); }
>>>
= Báo lỗi
- 3
- B
- B3
! §f()§ của B che toàn bộ các hàm tên f của A. Gọi được bằng §b.A::f(3)§.
? §class Stack : LinkedList { … };§ là kiểu kế thừa nào?
= private
- public
- protected
- Báo lỗi vì thiếu kiểu kế thừa
! Với §class§, không ghi thì mặc định là private.
? Cho §class B : public A§. Lệnh nào **sai**?
= B *p = new A;
- A *p = new B;
- A a = B();
- B b; A &r = b;
! Đối tượng A không có phần riêng của B, nên không tự đổi §A*§ sang §B*§.
`);

L(String.raw`
@lesson da-hinh | Hàm ảo và đa hình | C++ và hướng đối tượng | Slide 6.2
@lead Câu hỏi luôn là: qua con trỏ kiểu cha, hàm nào được gọi? Có §virtual§ thì nhìn đối tượng, không có thì nhìn kiểu con trỏ.
@basic
### Hai cách chọn hàm
| | Không virtual | Có virtual
| Quyết định lúc | biên dịch (kết nối sớm) | chạy (kết nối muộn)
| Dựa vào | kiểu của **con trỏ** | kiểu thật của **đối tượng**
Thử bật tắt §virtual§ để xem đường đi của lời gọi §p->say()§:
@@vt
### Điều kiện để có đa hình
Cần đủ ba thứ: kế thừa §public§, hàm §virtual§ ở lớp cha, và gọi qua **con trỏ hoặc tham chiếu** kiểu cha. Gọi qua biến đối tượng thường thì không có đa hình.
### Hàm thuần ảo và lớp trừu tượng
§virtual void say() = 0;§ là hàm thuần ảo. Lớp có ít nhất một hàm thuần ảo là **lớp trừu tượng**: không tạo được đối tượng, nhưng khai báo con trỏ thì được. Lớp con phải định nghĩa hết các hàm thuần ảo, nếu không nó cũng trừu tượng.
<<<
class Pet { public: virtual void say() = 0; virtual ~Pet() {} };
class Cat : public Pet { public: void say() { cout << "miao "; } };
class Dog : public Pet { public: void say() { cout << "gruh "; } };
int main() {
    Pet *p[3] = { new Dog, new Cat, new Cat };
    for (int i = 0; i < 3; i++) { p[i]->say(); delete p[i]; }
}
>>>
>> gruh miao miao
@must
- Cách làm mỗi câu: (1) con trỏ khai báo kiểu gì, (2) hàm đó trong lớp của con trỏ có §virtual§ không, (3) nếu có thì lấy bản của đối tượng thật, nếu không thì lấy bản của lớp con trỏ.
- Đã §virtual§ ở cha thì ở con **tự động** virtual, dù không ghi.
- Phải trùng cả tham số lẫn §const§ mới là ghi đè. Sai khác một chút là thành hàm mới. Viết §override§ để trình biên dịch kiểm tra giúp.
- **Hàm hủy ảo**: §delete§ con trỏ cha trỏ tới đối tượng con mà hàm hủy không virtual thì phần của con không được hủy.
- Hàm tạo **không thể** virtual. Hàm §static§ cũng không.
@@trace Trộn hàm thường và hàm ảo (câu 36 đề 20241)
<<<
class Rect { protected: int w, h;
public: Rect(int w, int h) : w(w), h(h) {}
    int Bound() const { return 2 * (w + h); }
    virtual int Area() const { return w * h; }
};
class Circle : public Rect {
public: Circle(int d) : Rect(d, d) {}
    int Bound() const { return Rect::Bound() * 3 / 4; }
    int Area() const override { return Rect::Area() * 3 / 4; }
};
int main() {
    Rect *p = new Circle(10);
    cout << p->Bound() << " ";
    cout << p->Area();
}
>>>
12 | main: p=->c # heap: c={kiểu thật:Circle,w:10,h:10} | Con trỏ kiểu Rect, đối tượng thật là Circle.
13 | = | Bound không virtual nên theo kiểu con trỏ: Rect::Bound = 2 · 20. | 40 
14 | = | Area có virtual nên theo đối tượng: Circle::Area = 100 · 3 / 4. | 75
@@end
@adv
### Bảng hàm ảo
Mỗi lớp có hàm ảo có một bảng (vtable) chứa địa chỉ các hàm ảo của lớp đó. Mỗi đối tượng mang thêm một con trỏ ẩn (vptr) tới bảng. Do đó §sizeof§ đối tượng tăng thêm 8 byte trên máy 64 bit.
<<<
class A { int x; void f() {} };
class B { int x; virtual void f() {} };
int main() { cout << sizeof(A) << " " << sizeof(B); }
>>>
>> 4 16
(4 byte x + 8 byte vptr, làm tròn lên bội của 8 thành 16.)
### Gọi hàm ảo trong hàm tạo
Trong hàm tạo của lớp cha, phần con chưa tồn tại nên lời gọi hàm ảo dùng bản của **cha**.
<<<
struct A { A() { f(); } virtual void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { B b; A *p = &b; p->f(); }
>>>
>> AB
### Tham số mặc định đi theo kiểu con trỏ
Thân hàm chọn theo đối tượng, nhưng giá trị mặc định của tham số lại lấy theo kiểu con trỏ, vì được điền lúc biên dịch.
### dynamic_cast
§B *q = dynamic_cast<B*>(p);§ kiểm tra lúc chạy: nếu đối tượng không phải B thì trả về NULL. Chỉ dùng được khi lớp cha có hàm ảo.
@quiz
? (Đề 20241, câu 26) Cho biết kết quả:
<<<
class A { public:
  void func() { cout << "a"; } };
class B : public A { public:
  void func() { A::func(); cout << "b"; } };
int main() { A* p = new B(); p->func(); }
>>>
= a
- b
- ab
- ba
! Không có §virtual§ nên theo kiểu con trỏ A.
? (Đề 20241, câu 36) Cho biết kết quả:
<<<
class Rect { int w, h;
public: Rect(int w, int h) : w(w), h(h) { }
  int Bound() const { return 2 * (w + h); }
  virtual int Area() const { return w * h; } };
class Circle : public Rect {
public: Circle(int d) : Rect(d, d) { }
  int Bound() const { return Rect::Bound() * 3 / 4; }
  int Area() const override { return Rect::Area() * 3 / 4; } };
int main() { Rect* p = new Circle(10);
  cout << p->Bound() << ' ' << p->Area() << endl; }
>>>
= 40 75
- 40 100
- 30 100
- 30 75
! Bound không virtual: lấy bản Rect là 40. Area virtual: lấy bản Circle là 75.
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual void f() { cout << "A"; } };
class B : public A { public: void f() { cout << "B"; } };
void g(A x) { x.f(); }
void h(A &x) { x.f(); }
int main() { B b; g(b); h(b); }
>>>
= AB
- BB
- AA
- BA
! g nhận tham trị: đối tượng bị cắt thành A. h nhận tham chiếu nên có đa hình.
? Cho biết kết quả trên màn hình (hàm hủy của A không virtual, lấy kết quả thường gặp):
<<<
class A { public: ~A() { cout << "a"; } };
class B : public A { public: ~B() { cout << "b"; } };
int main() { A *p = new B; delete p; }
>>>
= a
- ba
- ab
- b
! Thiếu §virtual§ nên chỉ hàm hủy của A chạy (theo chuẩn là hành vi không xác định). Thêm §virtual ~A()§ thì được "ba".
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual ~A() { cout << "a"; } };
class B : public A { public: ~B() { cout << "b"; } };
int main() { A *p = new B; delete p; }
>>>
= ba
- a
- ab
- b
! Hàm hủy ảo: hủy B trước rồi tới A.
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual void f(int x) { cout << "A"; } };
class B : public A { public: void f(double x) { cout << "B"; } };
int main() { A *p = new B; p->f(3); }
>>>
= A
- B
- AB
- Báo lỗi
! Khác kiểu tham số nên B không ghi đè mà tạo hàm mới. Nếu viết §override§ sẽ bị báo lỗi ngay.
? Với §class S { public: virtual double dt() = 0; };§ lệnh nào **sai**?
= S s;
- S *p;
- void in(S &s);
- S *a[10];
! Không tạo được đối tượng của lớp trừu tượng, nhưng con trỏ và tham chiếu thì được.
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual void f() { cout << "1"; } void g() { f(); } };
class B : public A { public: void f() { cout << "2"; } };
int main() { B b; b.g(); A a; a.g(); }
>>>
= 21
- 11
- 22
- 12
! g gọi §this->f()§, mà §this§ là con trỏ, nên có đa hình: với b in 2, với a in 1.
`);

L(String.raw`
@lesson stl | Template và thư viện STL | C++ nâng cao | Slide 7
@lead Template là khuôn để trình biên dịch tự sinh hàm hoặc lớp cho từng kiểu. STL là kho khuôn có sẵn, nổi bật là §vector§.
@basic
### Hàm template
<<<
template <class T> T lon(T a, T b) { return a > b ? a : b; }
int main() {
    cout << lon(3, 7) << " ";           // tự suy ra T = int
    cout << lon<double>(2.5, 2);        // chỉ rõ T = double
}
>>>
>> 7 2.5
Gọi §lon(2.5, 2)§ mà không chỉ rõ kiểu là **lỗi**: T không thể vừa là §double§ vừa là §int§.
### Lớp template
Với lớp thì ghi rõ kiểu khi dùng: §Array<int> a(10);§. Tham số có thể là giá trị và có thể có mặc định: §template <class T = int, int N = 100> class Pool§.
### vector
| Thao tác | Ý nghĩa
| §push_back(x)§ | thêm vào cuối
| §pop_back()§ | bỏ phần tử cuối
| §size()§ | số phần tử
| §v[i]§, §v.at(i)§ | truy cập; §at§ có kiểm tra biên
| §insert(it, x)§ | chèn **trước** vị trí it
| §erase(it)§ | xóa phần tử tại it
| §front()§, §back()§ | phần tử đầu, cuối
| §clear()§, §empty()§ | xóa hết, kiểm tra rỗng
@@vec
### Iterator
Iterator hoạt động như con trỏ: §*it§ lấy giá trị, §++it§ sang phần tử sau. §begin()§ trỏ phần tử đầu, §end()§ trỏ **sau** phần tử cuối nên không được đọc §*v.end()§.
<<<
vector<int> v = {4, 2, 6};
v.insert(v.begin() + 1, 9);                 // 4 9 2 6
sort(v.begin(), v.end());                   // 2 4 6 9
for (vector<int>::iterator it = v.begin(); it != v.end(); ++it) cout << *it << " ";
>>>
>> 2 4 6 9
@must
- §vector<int> v(5)§ là 5 số 0; §vector<int> v(5, 2)§ là 5 số 2; §vector<int> v{5, 2}§ là hai phần tử 5 và 2.
- §v.insert(v.begin() + k, x)§: x sẽ nằm ở chỉ số k, các phần tử sau lùi lại.
- §sort(b, e)§ sắp tăng dần. Giảm dần: §sort(b, e, greater<int>())§.
- §find(b, e, x)§ trả về iterator, không thấy thì trả về §e§.
- §max_element§ trả về **iterator**, phải thêm §*§ mới ra giá trị.
- §list§ không có §[]§ và không dùng được §sort(...)§ chung, phải gọi §l.sort()§.
- §string§ so sánh được bằng §==§, §<§, nối bằng §+§.
@adv
### Các khuôn chứa hay dùng
| Khuôn | Đặc điểm
| §vector§ | mảng động, truy cập §[i]§ nhanh, chèn giữa chậm
| §list§ | danh sách liên kết đôi, chèn xóa nhanh khi có iterator
| §map<K,V>§ | cặp khóa và giá trị, **tự sắp theo khóa**, khóa không trùng
| §set<T>§ | tập hợp, tự sắp, không trùng
| §stack§, §queue§ | vào sau ra trước, vào trước ra trước
<<<
map<string, int> m;
m["b"] = 2; m["a"] = 1; m["b"]++;
for (auto &p : m) cout << p.first << p.second << " ";
cout << m["z"] << m.size();       // m["z"] tự tạo phần tử mới bằng 0
>>>
>> a1 b3 03
### Chuyên biệt hóa template
Viết riêng một bản cho kiểu đặc biệt, ví dụ §template<> const char* max_(const char* a, const char* b)§ dùng §strcmp§ thay vì so sánh địa chỉ.
### Định dạng xuất và luồng chuỗi
Các thao tác trong §<iomanip>§: §setw(n)§ (chỉ tác dụng cho **một** lần xuất kế tiếp), §setprecision(p)§, §fixed§, §setfill(c)§.
<<<
cout << fixed << setprecision(2) << 3.14159 << "|" << setw(5) << 42 << "|" << 7;
>>>
>> 3.14|   42|7
§stringstream§ đọc ghi trên chuỗi. §ifstream§, §ofstream§ đọc ghi tệp, dùng §>>§, §<<§ giống §cin§, §cout§.
### Iterator mất hiệu lực
Sau §push_back§ hoặc §insert§, vector có thể chuyển sang vùng nhớ mới, mọi iterator và con trỏ cũ đều hỏng. Khi xóa trong vòng lặp hãy viết §it = v.erase(it)§.
@quiz
? Cho biết kết quả trên màn hình:
<<<
vector<int> v = {5, 3, 8};
v.push_back(1); v.pop_back();
v.insert(v.begin(), 7);
cout << v.size() << " " << v[1];
>>>
= 4 5
- 4 7
- 5 5
- 3 3
! Thêm rồi bỏ số 1. Chèn 7 vào đầu: 7 5 3 8.
? Cho biết kết quả trên màn hình:
<<<
vector<int> a(3, 2), b{3, 2};
cout << a.size() << b.size() << a[0] << b[0];
>>>
= 3223
- 2232
- 3322
- 2323
! a có ba phần tử bằng 2. b có hai phần tử là 3 và 2.
? Cho biết kết quả khi biên dịch:
<<<e
template <class T> T cong(T a, T b) { return a + b; }
int main() { cout << cong(1, 2.5); }
>>>
= Báo lỗi
- 3.5
- 3
- 4
! T vừa là int vừa là double. Sửa bằng §cong<double>(1, 2.5)§.
? Cho biết kết quả trên màn hình:
<<<
vector<int> a{4, 2, 6};
a.push_back(1);
a.insert(a.begin() + 2, 3);
a.insert(a.end() - 1, 5);
a[3] = 10;
for (auto j = a.rbegin(); j != a.rend(); j++) cout << *j << ' ';
>>>
= 1 5 10 3 2 4
- 4 2 3 10 5 1
- 1 5 6 3 2 4
- 1 10 6 3 2 4
! 4 2 6 1 → 4 2 3 6 1 → 4 2 3 6 5 1 → a[3] = 10: 4 2 3 10 5 1. Duyệt ngược bằng §rbegin§.
? Cho biết kết quả trên màn hình:
<<<
template <class T, int N> int cot(T (&a)[N]) { return N; }
template <class T> T tong(T a, T b) { return a + b; }
int main() { int m[4]; cout << cot(m) << tong(string("a"), string("b")); }
>>>
= 4ab
- 16ab
- 8ab
- Báo lỗi
! N được suy ra từ mảng truyền vào bằng tham chiếu. §+§ với §string§ là nối chuỗi.
? Cho biết kết quả trên màn hình:
<<<
map<int, string> m;
m[3] = "C"; m[1] = "A"; m[3] = "X"; m[2] = "B";
for (auto &p : m) cout << p.second;
>>>
= ABX
- CAXB
- ABC
- XAB
! map tự sắp theo khóa 1, 2, 3. Gán lại m[3] thì ghi đè, không thêm mới.
? §v.end()§ trỏ tới đâu?
= Vị trí ngay sau phần tử cuối
- Phần tử cuối
- Phần tử đầu
- NULL
! Vì vậy vòng lặp dùng §it != v.end()§ và không được đọc §*v.end()§.
? Cho biết kết quả trên màn hình:
<<<
vector<int> v = {3, 9, 4, 7};
sort(v.begin(), v.end(), greater<int>());
cout << v[1] << *max_element(v.begin() + 2, v.end());
>>>
= 74
- 49
- 79
- 43
! Giảm dần: 9 7 4 3. v[1] = 7. Lớn nhất từ chỉ số 2 trở đi là 4.
`);

L(String.raw`
@lesson ngoai-le | Xử lý ngoại lệ | C++ nâng cao | Slide 8
@lead §throw§ ném một giá trị ra, chương trình bỏ dở mọi việc và đi tìm §catch§ phù hợp gần nhất.
@basic
### try, throw, catch
<<<
double chia(int a, int b) {
    if (b == 0) throw "Chia cho 0";
    return (double)a / b;
}
int main() {
    try {
        cout << chia(5, 2) << " ";
        cout << chia(1, 0) << " ";
        cout << "khong bao gio chay";
    } catch (const char *msg) {
        cout << msg;
    }
    cout << " | xong";
}
>>>
>> 2.5 Chia cho 0 | xong
Lệnh sau §throw§ trong khối §try§ **không chạy**. Sau khi §catch§ xử lý xong, chương trình chạy tiếp ở dưới khối catch, không quay lại chỗ ném.
### Chọn catch
Xét từ trên xuống, lấy cái **đầu tiên** khớp kiểu. §catch (...)§ bắt mọi thứ và phải đứng cuối.
@@trace Ngoại lệ đi ngược qua các hàm
<<<
struct R { string t; R(string s) : t(s) {} ~R() { cout << "~" << t; } };
void h() { R x("h"); throw 7; cout << "A"; }
void g() { R y("g"); h(); cout << "B"; }
int main() {
    try { g(); cout << "C"; }
    catch (int e) { cout << e; }
    cout << "D";
}
>>>
5 | main: | Vào khối try, gọi g.
3 | main: # g: y={t:g} | g tạo y rồi gọi h.
2 | main: # g: y={t:g} # h: x={t:h} | h tạo x rồi ném số 7. Chữ A không được in.
2 | main: # g: y={t:g} # h: x=† | h không có catch nên bị bỏ. Đối tượng cục bộ vẫn được hủy đàng hoàng. | ~h
3 | main: # g: y=† | g cũng không có catch, tiếp tục đi ngược. Chữ B không được in. | ~g
6 | main: e=7 | Về tới main: catch (int e) khớp kiểu. | 7
7 | main: | Chạy tiếp sau khối catch. | D
@@end
@must
- §throw 10§ là §int§, chỉ §catch (int)§ hoặc §catch (...)§ bắt được. Catch **không tự đổi** §int§ sang §double§, §char§ sang §int§.
- §throw "loi"§ có kiểu §const char*§, không phải §string§.
- Không ai bắt thì chương trình gọi §terminate§ và dừng đột ngột.
- §throw;§ (không kèm gì) trong catch là ném lại chính ngoại lệ đang xử lý ra khối try bên ngoài.
- Bắt lớp **con trước, lớp cha sau**. Đặt cha trước thì catch của con không bao giờ tới lượt.
- Đối tượng cục bộ được hủy khi ngoại lệ đi qua; vùng nhớ §new§ trần thì không tự giải phóng.
@adv
### Lớp ngoại lệ chuẩn
Mọi ngoại lệ chuẩn kế thừa §std::exception§ với hàm ảo §what()§.
| Lớp | Khi nào
| §bad_alloc§ | §new§ thất bại
| §out_of_range§ | §v.at(i)§ vượt biên
| §invalid_argument§ | §stoi("abc")§
| §runtime_error§, §logic_error§ | tự ném kèm thông báo
### Tự định nghĩa ngoại lệ
<<<
class MyEx : public exception {
public:
    const char *what() const noexcept override { return "Loi cua toi"; }
};
int main() {
    try { throw MyEx(); }
    catch (exception &e) { cout << e.what(); }   // tham chiếu: giữ đa hình
}
>>>
>> Loi cua toi
Nên bắt bằng **tham chiếu**. Bắt §catch (exception e)§ sẽ cắt mất phần lớp con.
### Ngoại lệ trong hàm tạo và hàm hủy
Hàm tạo ném ngoại lệ thì đối tượng coi như chưa tồn tại, hàm hủy của nó không chạy (nhưng các thành phần đã tạo xong vẫn được hủy). Không nên ném ngoại lệ từ hàm hủy.
@quiz
? Cho biết kết quả trên màn hình:
<<<
int main() {
  try { cout << "1"; throw 5; cout << "2"; }
  catch (int x) { cout << x; }
  cout << "3"; }
>>>
= 153
- 1253
- 15
- 13
! Lệnh in "2" nằm sau §throw§ nên bị bỏ qua. Sau catch chương trình chạy tiếp.
? Cho biết kết quả trên màn hình:
<<<
int main() {
  try { throw 'a'; }
  catch (int x) { cout << "int"; }
  catch (...) { cout << "khac"; } }
>>>
= khac
- int
- 97
- Chương trình dừng đột ngột
! §catch§ không tự đổi §char§ sang §int§, nên rơi vào §catch (...)§.
? Cho biết kết quả trên màn hình:
<<<
int main() {
  try {
    try { throw 20; }
    catch (int n) { cout << "A"; throw; }
  } catch (int n) { cout << "B" << n; } }
>>>
= AB20
- A
- B20
- AB
! §throw;§ ném lại chính giá trị 20 cho khối ngoài.
? Cho biết kết quả trên màn hình:
<<<
class A { public: ~A() { cout << "H"; } };
void f() { A a; throw 1; }
int main() { try { f(); } catch (int) { cout << "C"; } }
>>>
= HC
- CH
- C
- H
! Đối tượng cục bộ của f bị hủy **trước** khi thân catch chạy.
? Cho biết kết quả trên màn hình:
<<<
class E1 {}; class E2 : public E1 {};
int main() {
  try { throw E2(); }
  catch (E1 &e) { cout << "E1"; }
  catch (E2 &e) { cout << "E2"; } }
>>>
= E1
- E2
- E1E2
- Báo lỗi
! E2 là một E1 nên catch đầu tiên đã khớp. Trình biên dịch chỉ cảnh báo, không báo lỗi.
? Cho biết kết quả trên màn hình:
<<<
int main() { vector<int> v(3);
  try { v.at(5) = 1; cout << "OK"; }
  catch (out_of_range &e) { cout << "Vuot bien"; } }
>>>
= Vuot bien
- OK
- Chương trình sập
- Báo lỗi
! §at§ kiểm tra biên và ném §out_of_range§. Dùng §v[5]§ thì không có kiểm tra.
? §catch (...)§ phải đặt ở đâu trong dãy catch?
= Cuối cùng
- Đầu tiên
- Vị trí nào cũng được
- Ngoài khối try
! Nó bắt mọi kiểu nên phải đứng sau; đặt trước sẽ bị báo lỗi biên dịch.
? Cho biết kết quả trên màn hình:
<<<
int f(int x) { if (x < 0) throw string("am"); return x * 2; }
int main() {
  for (int i = 1; i >= -1; i--)
    try { cout << f(i) << " "; } catch (string &s) { cout << s; } }
>>>
= 2 0 am
- 2 am
- 2 0 -2
- am
! i = 1 in 2, i = 0 in 0, i = −1 ném chuỗi "am". Khối try nằm trong vòng lặp nên mỗi lần được xử lý riêng.
`);
