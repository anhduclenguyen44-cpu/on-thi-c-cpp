// Phần "Bẫy đi thi" và câu hỏi kèm theo. Bai(id, nội dung) nối thêm vào bài đã có; cú pháp như parse.js
// Trong mỗi bẫy:   ~ điều dễ nghĩ nhầm    * thực ra
Bai('kieu-du-lieu', String.raw`
@trap
### Ép kiểu quá muộn
<<<c
int tong = 17, n = 4;
float tb = tong / n;
printf("%.2f", tb);
>>>
>> 4.00
~ Biến nhận là float nên kết quả là 4.25.
* Kiểu của biến nhận không ảnh hưởng tới phép chia. Hai vế là int nên chia nguyên xong mới đổi sang float. Sửa: §(float)tong / n§ hoặc §tong * 1.0 / n§.
### float không bằng double
<<<c
float x = 0.1;
if (x == 0.1) printf("bang"); else printf("khac");
>>>
>> khac
~ Vừa gán 0.1 xong thì phải bằng 0.1.
* Hằng §0.1§ là double, còn x chỉ giữ độ chính xác float nên hai số lệch nhau một chút. Với 0.5 thì lại bằng, vì 0.5 biểu diễn được chính xác. Không so sánh số thực bằng §==§.
### Ký tự số không phải là số
<<<c
char c = '7';
printf("%d %d", c + 1, c - '0' + 1);
>>>
>> 56 8
~ §'7' + 1§ là 8.
* §'7'§ có mã 55. Muốn lấy giá trị phải trừ §'0'§.
### char quay vòng
<<<c
unsigned char a = 250;
a = a + 10;
printf("%d", a);
>>>
>> 4
~ Kết quả là 260.
* unsigned char chỉ giữ 8 bit: 260 − 256 = 4. Nhưng §printf("%d", a + 10)§ mà không gán lại thì in đúng số lớn, vì biểu thức được tính bằng int.
### sizeof không chạy biểu thức
<<<c
int i = 5;
int s = sizeof(i++);
printf("%d %d", s, i);
>>>
>> 4 5
~ i tăng lên 6.
* §sizeof§ chỉ xem kiểu lúc biên dịch, biểu thức bên trong không được thực hiện.
### sizeof của hằng ký tự: C khác C++
~ §sizeof('A')§ luôn là 1.
* Trong **C**, §'A'§ có kiểu int nên là 4. Trong **C++** mới là 1. Đọc kỹ đề đang dùng §printf§ hay §cout§.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
float x = 5 / 2 + 5 / 2.0;
printf("%.1f", x);
>>>
= 4.5
- 5.0
- 4.0
- 5.5
! Vế trái chia nguyên được 2, vế phải chia thực được 2.5. Từng phép chia xét kiểu riêng, không bị "lây" từ phép chia bên cạnh.
? Cho biết kết quả trên màn hình:
<<<c
unsigned char a = 200, b = 100;
unsigned char c = a + b;
printf("%d %d", a + b, c);
>>>
= 300 44
- 300 300
- 44 44
- 44 300
! §a + b§ được tính bằng int nên là 300. Gán vào c thì chỉ còn 300 − 256 = 44.
? Cho biết kết quả trên màn hình:
<<<
char c = 'a';
cout << c + 1 << " " << (char)(c + 1);
>>>
= 98 b
- b b
- b 98
- 98 98
! §c + 1§ có kiểu int nên §cout§ in số. Ép về char mới in ký tự.
? Cho biết kết quả trên màn hình:
<<<c
int x = 3.99 + 3.99;
int y = (int)3.99 + (int)3.99;
printf("%d %d", x, y);
>>>
= 7 6
- 8 8
- 7 7
- 8 6
! x: cộng được 7.98 rồi mới cắt còn 7. y: cắt từng số còn 3 + 3 = 6.
`);
Bai('toan-tu', String.raw`
@trap
### a+++b được tách thế nào
<<<c
int a = 2, b = 3;
int c = a+++b;
printf("%d %d %d", a, b, c);
>>>
>> 3 3 5
~ Là a + (++b), nên c = 6.
* Trình biên dịch gom từ trái sang, lấy cụm dài nhất: §a++ + b§.
### Gán kép với vế phải dài
<<<c
int x = 10;
x -= 3 - 2;
printf("%d", x);
>>>
>> 9
~ 10 − 3 − 2 = 5.
* §x -= 3 - 2§ là §x = x - (3 - 2)§. Vế phải luôn có ngoặc ngầm.
### Phủ định và so sánh
<<<c
int x = 5;
printf("%d %d", !x == 0, !(x == 0));
>>>
>> 1 1
~ §!x == 0§ nghĩa là "x khác 0" theo đúng ý người viết.
* Nó là §(!x) == 0§. Ở đây tình cờ giống nhau, nhưng với §!x == 5§ thì là §0 == 5§, luôn sai dù x bằng mấy.
### || ưu tiên thấp hơn &&
<<<c
int a = 1, b = 0, c = 0;
printf("%d %d", a || b && c, (a || b) && c);
>>>
>> 1 0
~ Tính từ trái sang nên hai biểu thức giống nhau.
* §&&§ được gom trước: §a || (b && c)§.
### Ngắn mạch làm biến không đổi
<<<c
int i = 1, j = 1;
int k = i++ || j++;
printf("%d %d %d", i, j, k);
>>>
>> 2 1 1
~ Cả i và j đều tăng.
* Vế trái khác 0 là đủ kết luận đúng, §j++§ không được chạy. Và k chỉ nhận 1 hoặc 0.
### Toán tử ?: trong cout
<<<
int a = 5;
cout << (a > 3 ? "lon" : "nho");
>>>
>> lon
~ Bỏ ngoặc cũng được.
* §<<§ ưu tiên cao hơn §>§ và §?:§, nên thiếu ngoặc sẽ báo lỗi hoặc in ra số lạ.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int x = 2;
x *= 3 + 4;
printf("%d", x);
>>>
= 14
- 10
- 9
- 24
! §x = x * (3 + 4)§, không phải §x * 3 + 4§.
? Cho biết kết quả trên màn hình:
<<<c
int a = 5, b = 5;
int c = a++ == ++b;
printf("%d %d %d", a, b, c);
>>>
= 6 6 0
- 6 6 1
- 5 6 0
- 6 5 1
! So sánh dùng giá trị 5 (cũ của a) với 6 (mới của b) nên sai. Sau lệnh, cả hai biến đều là 6.
? Cho biết kết quả trên màn hình:
<<<c
int a = 0, b = 0, c;
c = ++a || ++b && ++b;
printf("%d %d %d", a, b, c);
>>>
= 1 0 1
- 1 2 1
- 1 1 1
- 1 2 2
! Dù §&&§ gom trước, việc tính vẫn từ trái sang: §++a§ đã đúng nên cả cụm sau §||§ bị bỏ qua.
? Cho biết kết quả trên màn hình:
<<<c
int x = 7;
int y = x > 5 > 3;
printf("%d", y);
>>>
= 0
- 1
- 7
- 3
! §7 > 5§ được 1, rồi §1 > 3§ sai.
`);
Bai('bit', String.raw`
@trap
### Cộng ưu tiên hơn dịch
<<<c
printf("%d %d", 1 << 2 + 1, (1 << 2) + 1);
>>>
>> 8 5
~ §1 << 2 + 1§ là 4 + 1 = 5.
* §+§ ưu tiên hơn §<<§ nên là §1 << 3§ = 8.
### Quên ngoặc khi kiểm tra bit
<<<c
int a = 6;
if (a & 1 == 0) printf("chan"); else printf("le");
>>>
>> le
~ 6 là số chẵn nên in "chan".
* §==§ ưu tiên hơn §&§: thành §a & (1 == 0)§ = §a & 0§ = 0, luôn sai. Phải viết §(a & 1) == 0§.
### & và && cho kết quả khác nhau
<<<c
int a = 4, b = 2;
printf("%d %d", a & b, a && b);
>>>
>> 0 1
~ Hai số đều khác 0 nên cả hai kết quả đều đúng.
* §100§ và §010§ không có bit 1 chung nên §a & b§ là 0. Còn §&&§ chỉ hỏi "khác 0 không".
### ^ không phải lũy thừa
<<<c
printf("%d", 2 ^ 3);
>>>
>> 1
~ 2 mũ 3 là 8.
* §^§ là XOR: §10 ^ 11 = 01§. Lũy thừa phải dùng §pow§ hoặc §1 << 3§.
### Dịch mà không gán thì biến không đổi
<<<c
int k = 8;
k >> 1;
k << 2;
printf("%d", k);
>>>
>> 8
~ 8 thành 4 rồi thành 16.
* §k >> 1§ chỉ tạo ra giá trị mới rồi bỏ đi, giống như viết §k + 1;§. Muốn đổi phải viết §k >>= 1§.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int a = 5;
a << 1;
a |= 2;
printf("%d", a);
>>>
= 7
- 10
- 11
- 5
! §a << 1§ không gán nên a vẫn là 5 = §101§. OR với §010§ được §111§ = 7.
? Cho biết kết quả trên màn hình:
<<<c
printf("%d", 16 >> 1 + 1);
>>>
= 4
- 9
- 8
- 2
! Cộng trước: §16 >> 2§ = 4.
? Cho biết kết quả trên màn hình:
<<<
int x = 3 ^ 2, y = 5 & 3 | 8;
cout << x << " " << y;
>>>
= 1 9
- 9 9
- 1 1
- 9 11
! §11 ^ 10 = 01§. §&§ trước §|§: 5 & 3 = 1, rồi 1 | 8 = 9.
? Cho biết kết quả trên màn hình:
<<<c
unsigned char a = 0xF0;
unsigned char b = a << 1;
printf("%X %X", a << 1, b);
>>>
= 1E0 E0
- E0 E0
- 1E0 1E0
- E0 1E0
! Biểu thức được tính bằng int nên giữ đủ §1E0§. Gán vào 8 bit thì mất bit cao, còn §E0§.
`);
Bai('dieu-khien', String.raw`
@trap
### Dấu chấm phẩy sau if
<<<c
int x = 3;
if (x > 5);
    printf("lon");
>>>
>> lon
~ 3 không lớn hơn 5 nên không in gì.
* §if§ điều khiển đúng câu lệnh rỗng §;§. Lệnh §printf§ nằm ngoài, luôn chạy. Thụt lề không có ý nghĩa gì với trình biên dịch.
### else đi với if nào
<<<c
int a = 1, b = 0;
if (a == 0)
    if (b == 0) printf("X");
else printf("Y");
printf("Z");
>>>
>> Z
~ else thẳng hàng với if ngoài nên in Y.
* else thuộc về §if (b == 0)§ gần nhất. Vì a khác 0 nên cả khối trong, kể cả else, bị bỏ qua.
### Thiếu ngoặc nhọn
<<<c
int s = 0, d = 0;
for (int i = 0; i < 3; i++)
    s += i;
    d++;
printf("%d %d", s, d);
>>>
>> 3 1
~ d tăng 3 lần.
* Chỉ §s += i§ thuộc vòng lặp.
### continue trong while có thể gây lặp vô hạn
~ Đổi §for§ thành §while§ thì §continue§ vẫn như cũ.
* Với §for§, phần §i++§ vẫn chạy sau §continue§. Với §while§, nếu §i++§ nằm dưới §continue§ thì bị bỏ qua và lặp mãi.
### Biến đếm không dấu
~ §for (unsigned i = 3; i >= 0; i--)§ chạy 4 lần.
* Số không dấu luôn ≥ 0. Sau 0, i quay thành số rất lớn nên lặp vô hạn.
### Số thực trong điều kiện lặp
<<<c
int d = 0;
for (double x = 0; x != 1.0 && d < 20; x += 0.1) d++;
printf("%d", d);
>>>
>> 20
~ Cộng 0.1 mười lần thì được 1.0 và dừng.
* Sai số cộng dồn làm x không bao giờ đúng bằng 1.0; ở đây chỉ dừng nhờ §d < 20§.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int x = 0;
if (x = 5) printf("%d", x);
else printf("khong");
>>>
= 5
- khong
- 0
- Báo lỗi
! §=§ là gán: x thành 5 và điều kiện mang giá trị 5, tức là đúng.
? Cho biết kết quả trên màn hình:
<<<c
int i, d = 0;
for (i = 0; i < 10; i++) {
  if (i == 5) break;
  if (i % 2) continue;
  d++;
}
printf("%d %d", i, d);
>>>
= 5 3
- 10 3
- 6 3
- 5 2
! §break§ thoát ngay nên §i++§ không chạy, i dừng ở 5. d đếm 0, 2, 4.
? Cho biết kết quả trên màn hình:
<<<c
int n = 5;
while (n-- > 0) if (n == 2) break;
printf("%d", n);
>>>
= 2
- 3
- 1
- -1
! So sánh dùng giá trị cũ rồi n mới giảm, nên trong thân vòng lặp n đã nhỏ hơn. Khi n = 2 thì thoát.
? Cho biết kết quả trên màn hình:
<<<c
int n = 3;
while (n--);
printf("%d", n);
>>>
= -1
- 0
- 3
- Lặp vô hạn
! Khi n = 0, điều kiện dùng giá trị 0 nên dừng, nhưng §n--§ vẫn thực hiện, còn −1.
`);
Bai('mang', String.raw`
@trap
### {1} không phải là "tất cả bằng 1"
<<<c
int a[4] = {1};
printf("%d %d %d", a[0], a[1], a[3]);
>>>
>> 1 0 0
~ Vì §{0}§ cho toàn 0 nên §{1}§ cho toàn 1.
* Chỉ phần tử đầu nhận 1, phần thiếu luôn là 0.
### Chỉ số cuối là n − 1
~ §int a[5]; a[5] = 7;§ sẽ báo lỗi biên dịch.
* Vẫn biên dịch được và có thể chạy bình thường, nhưng đang ghi đè lên vùng nhớ khác. Kết quả là không xác định.
### a[i] = i++ là vùng cấm
~ §a[i] = i++§ gán vào ô cũ rồi tăng i.
* Trong C, biến i vừa được đọc vừa được sửa trong cùng biểu thức nên không xác định. Đề nghiêm túc sẽ viết §a[i++] = x§, và khi đó dùng chỉ số **cũ**.
### a[i++] và a[++i]
<<<c
int a[] = {10, 20, 30, 40}, i = 0;
int x = a[i++];
int y = a[++i];
printf("%d %d %d", x, y, i);
>>>
>> 10 30 2
~ y là 20 vì chỉ dịch thêm một ô.
* Sau dòng đầu i = 1, rồi §++i§ làm i = 2 trước khi truy cập.
### In chỉ số hay in giá trị
~ Thấy vòng lặp tìm số chẵn là in các số chẵn.
* Đọc kỹ §cout << i§ hay §cout << A[i]§. Câu 27 đề 20241 gài đúng chỗ này, và còn gài §n§ nhỏ hơn số phần tử thật.
### Mảng ngoặc trong và ngoặc ngoài
<<<c
int a[2][3] = {{1}, {2}};
int b[2][3] = {1, 2};
printf("%d %d", a[1][0], b[1][0]);
>>>
>> 2 0
~ Hai cách viết như nhau.
* Có ngoặc trong thì mỗi ngoặc một hàng. Không có thì xếp đầy hàng 0 trước.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int a[5] = {5}, s = 0;
for (int i = 0; i < 5; i++) s += a[i];
printf("%d", s);
>>>
= 5
- 25
- 0
- Không xác định
! Mảng là 5 0 0 0 0.
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {1, 2, 3, 4}, i = 1;
a[i++] = 9;
a[i] += 1;
printf("%d%d%d%d %d", a[0], a[1], a[2], a[3], i);
>>>
= 1944 2
- 1294 2
- 1934 1
- 1295 2
! §a[i++] = 9§ ghi vào a[1] rồi i = 2. Sau đó a[2] = 3 + 1 = 4.
? Cho biết kết quả trên màn hình:
<<<c
int a[3] = {1, 2, 3}, b[3];
for (int i = 0; i < 3; i++) b[i] = a[2 - i];
a[0] = b[0];
printf("%d%d", a[0], b[2]);
>>>
= 31
- 33
- 11
- 13
! b = 3 2 1. a[0] thành 3, nhưng b[2] đã chép xong từ trước nên vẫn là 1.
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {1, 2, 3, 4};
for (int i = 0; i < 4; i++) a[i] = a[3 - i];
for (int i = 0; i < 4; i++) printf("%d", a[i]);
>>>
= 4334
- 4321
- 1234
- 4343
! Đây không phải đảo mảng: khi tới i = 2, a[1] đã bị ghi đè thành 3. Muốn đảo phải hoán vị và chỉ chạy tới nửa mảng.
`);
Bai('chuoi', String.raw`
@trap
### '\0' khác '0' và khác "0"
<<<c
char s[] = "a0b";
s[1] = '\0';
printf("%s %d", s, (int)sizeof(s));
>>>
>> a 4
~ In ra a0b vì chỉ thay số 0 bằng số 0.
* §'\0'§ có mã 0, §'0'§ có mã 48. Thay xong thì chuỗi bị cắt, nhưng §sizeof§ vẫn đếm đủ 4 byte.
### '\0' nằm sẵn giữa chuỗi
<<<c
char s[] = "ab\0cd";
printf("%d %d", (int)strlen(s), (int)sizeof(s));
>>>
>> 2 6
~ strlen là 5 hoặc 6.
* §strlen§ dừng ở §'\0'§ đầu tiên. §sizeof§ đếm a, b, \0, c, d và một \0 tự thêm.
### strcmp trả về 0 khi bằng
<<<c
if (strcmp("abc", "abc")) printf("giong"); else printf("khac");
>>>
>> khac
~ Hai chuỗi giống nhau nên in "giong".
* Bằng nhau trả về 0, mà 0 là sai. Phải viết §strcmp(a, b) == 0§ hoặc §!strcmp(a, b)§.
### So sánh theo mã ký tự, không theo độ dài hay giá trị
<<<c
printf("%d %d", strcmp("9", "10") > 0, strcmp("a", "Z") > 0);
>>>
>> 1 1
~ "9" nhỏ hơn "10", "a" đứng trước "Z".
* So từng ký tự: §'9'§ (57) lớn hơn §'1'§ (49). Chữ thường (97 trở đi) lớn hơn mọi chữ hoa (65–90).
### sizeof với con trỏ chuỗi
<<<c
char a[] = "Bach Khoa";
char *p = a;
printf("%d %d %d", (int)sizeof(a), (int)sizeof(p), (int)strlen(p));
>>>
>> 10 8 9
~ Ba số bằng nhau.
* §sizeof(p)§ chỉ là cỡ con trỏ trên máy 64 bit.
### scanf("%s") chỉ lấy một từ
~ Nhập "Nguyen Van A" thì §%s§ lấy cả tên.
* Chỉ lấy "Nguyen", phần còn lại nằm trong bộ đệm và lần đọc sau sẽ nhận.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
char s[] = "Hello";
s[strlen(s) - 2] = '\0';
printf("%s%d", s, (int)strlen(s));
>>>
= Hel3
- Hell4
- Hel5
- Hello5
! Độ dài 5, ghi §'\0'§ vào chỉ số 3, còn "Hel".
? Cho biết kết quả trên màn hình:
<<<c
char s[] = "12345";
int t = 0;
for (int i = 0; s[i]; i++) if (s[i] % 2 == 0) t += s[i] - '0';
printf("%d", t);
>>>
= 6
- 9
- 102
- 15
! Mã của §'2'§ là 50, §'4'§ là 52: chẵn lẻ của mã trùng với chẵn lẻ của chữ số, vì §'0'§ = 48 là số chẵn. Tổng 2 + 4.
? Cho biết kết quả trên màn hình:
<<<c
char s[10] = "abc";
s[3] = 'd';
s[5] = 'f';
printf("%s", s);
>>>
= abcd
- abcdf
- abcd f
- abc
! Phần còn lại của mảng là 0, nên s[4] là §'\0'§ và chuỗi dừng ở đó.
? Cho biết kết quả trên màn hình:
<<<
string a = "Ab", b = "ab";
cout << (a == b) << (a < b) << a + b << a.size();
>>>
= 01Abab2
- 11Abab2
- 00Abab4
- 01Abab3
! §string§ so theo nội dung: 'A' (65) nhỏ hơn 'a' (97). §size()§ không tính ký tự kết thúc.
`);
Bai('con-tro', String.raw`
@trap
### Đổi con trỏ, không đổi biến
<<<c
int a = 1, b = 2;
int *p = &a;
p = &b;
*p = 9;
printf("%d %d", a, b);
>>>
>> 1 9
~ p gắn với a nên a = 9.
* §p = &b§ bẻ mũi tên sang b. Từ đó mọi thao tác qua §*p§ đều vào b.
### Lưu giá trị khác với lưu địa chỉ
<<<c
int a = 5;
int *p = &a;
int x = *p;
*p = 8;
printf("%d %d", x, *p);
>>>
>> 5 8
~ x lấy từ p nên cũng đổi thành 8.
* x là bản chép tại thời điểm đó, không còn liên hệ với a.
### *p++ không tăng giá trị
<<<c
int a[] = {5, 7};
int *p = a;
*p++;
printf("%d %d", a[0], *p);
>>>
>> 5 7
~ a[0] tăng thành 6.
* Hậu tố §++§ gắn với p trước. Muốn tăng giá trị phải viết §(*p)++§.
### Dấu * trong phép nhân và chia
<<<c
int a = 12, b = 4, *p = &b;
printf("%d %d", a / *p, a * *p);
>>>
>> 3 48
~ Hai dấu sao cạnh nhau là lỗi.
* §a * *p§ là a nhân với giá trị p trỏ tới. Nhưng nhớ để cách ở §a / *p§, vì viết liền §/*§ sẽ thành mở chú thích.
### Khai báo và gán trông giống nhau
~ §int *p = &a;§ nên sau này viết §*p = &a;§.
* Trong khai báo, §&a§ được gán cho **p**. Về sau phải viết §p = &a;§. Viết §*p = &a§ là gán địa chỉ vào ô int, sai kiểu.
### So sánh hai con trỏ
<<<c
int a = 3, b = 3, *p = &a, *q = &b;
printf("%d %d", p == q, *p == *q);
>>>
>> 0 1
~ Cùng giá trị 3 nên p == q.
* §p == q§ hỏi có cùng một ô không. §*p == *q§ mới so giá trị.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int a = 10, b = 20, *p = &a, *q = &b, *t;
t = p; p = q; q = t;
printf("%d %d %d %d", a, b, *p, *q);
>>>
= 10 20 20 10
- 20 10 20 10
- 20 10 10 20
- 10 20 10 20
! Chỉ hoán vị hai mũi tên. a và b giữ nguyên, nhưng nhìn qua p và q thì thấy đã đổi.
? Cho biết kết quả trên màn hình:
<<<c
int a = 2, *p = &a, b = *p;
b++;
++*p;
printf("%d %d", a, b);
>>>
= 3 3
- 2 3
- 4 4
- 3 2
! b là bản sao, tăng riêng thành 3. §++*p§ tăng a thành 3. Hai số bằng nhau chỉ là trùng hợp.
? Cho biết kết quả trên màn hình:
<<<c
int a = 6, *p = &a, *q = p;
*q /= 2;
q = NULL;
printf("%d", *p + 1);
>>>
= 4
- 7
- 3
- Chương trình bị lỗi khi chạy
! p và q cùng trỏ a nên a = 3. Gán q = NULL không ảnh hưởng p. §*p + 1§ = 4.
? Với §int a = 5; int * const p = &a; int b;§ lệnh nào **sai**?
= p = &b;
- *p = 7;
- a = 9;
- b = *p + 1;
! §* const p§: chính con trỏ là hằng, không trỏ đi nơi khác được, nhưng vẫn sửa được giá trị.
`);
Bai('con-tro-mang', String.raw`
@trap
### *p + 2 và *(p + 2)
<<<c
int a[] = {10, 20, 35};
int *p = a;
printf("%d %d", *p + 2, *(p + 2));
>>>
>> 12 35
~ Hai cách viết như nhau.
* §*§ ưu tiên hơn §+§: vế đầu lấy 10 rồi cộng 2.
### Con trỏ lệch gốc thì p[i] cũng lệch
<<<c
int a[] = {1, 2, 3, 4, 5};
int *p = a + 1;
printf("%d %d", p[2], *(p + 3));
>>>
>> 4 5
~ p[2] là a[2] = 3.
* §p[2]§ là §*(p + 2)§, tính từ chỗ p đang đứng: a[3].
### Hiệu con trỏ không phải số byte
~ Hai phần tử int cách nhau 3 ô thì hiệu là 12.
* Hiệu là 3. Muốn số byte phải đổi sang §char*§ trước khi trừ.
### Duyệt xong quên con trỏ đã ở cuối
<<<c
int a[] = {1, 2, 3}, s = 0;
int *p;
for (p = a; p < a + 3; p++) s += *p;
printf("%d %d", s, (int)(p - a));
>>>
>> 6 3
~ p vẫn ở đầu mảng.
* Sau vòng lặp p trỏ **sau** phần tử cuối. Đọc §*p§ lúc này là lỗi.
### Sửa qua con trỏ là sửa mảng thật
<<<c
char s[] = "abcd";
char *p = s + 1;
*p = 'X';
p[1] = 'Y';
printf("%s %s", s, p);
>>>
>> aXYd XYd
~ s vẫn là abcd vì chỉ sửa p.
* p không có mảng riêng. In p thì chuỗi bắt đầu từ chỗ p trỏ.
### int *p[3] và int (*p)[3]
~ Chỉ khác cách viết.
* §int *p[3]§: mảng 3 con trỏ, §sizeof§ = 24 trên máy 64 bit. §int (*p)[3]§: một con trỏ, §sizeof§ = 8.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {3, 6, 9, 12};
int *p = &a[2];
printf("%d %d %d", *p - 1, *(p - 1), p[1]);
>>>
= 8 6 12
- 6 6 12
- 8 6 6
- 6 8 12
! §*p - 1§ = 9 − 1. §*(p - 1)§ là a[1]. §p[1]§ là a[3].
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {1, 2, 3, 4, 5};
int *p = a, *q = a + 4;
while (p < q) { *p += *q; p++; q--; }
printf("%d %d %d", a[0], a[1], a[2]);
>>>
= 6 6 3
- 6 6 6
- 6 7 3
- 5 5 3
! 1+5, 2+4, rồi p và q gặp nhau ở a[2] nên dừng, a[2] không đổi.
? Cho biết kết quả trên màn hình:
<<<c
char s[] = "HUST2031";
char *p = s;
while (*p > '9') p++;
printf("%s %d", p, (int)(p - s));
>>>
= 2031 4
- HUST 4
- 2031 5
- T2031 3
! Chữ hoa có mã lớn hơn §'9'§. Vòng lặp dừng ở ký tự số đầu tiên, chỉ số 4.
? Cho biết kết quả trên màn hình:
<<<c
int a[] = {1, 3, 5, 7};
int *p = a;
int x = *p++ + 10;
p = a;
x = *++p + 1;
printf("%d %d", x, a[1]);
>>>
= 4 3
- 4 4
- 2 3
- 5 3
! Giá trị x tính trước bị ghi đè nên không cần quan tâm. p về a, §*++p§ là a[1] = 3, cộng 1 vào x chứ không vào mảng.
`);
Bai('cap-phat-dong', String.raw`
@trap
### Ngoặc tròn và ngoặc vuông
<<<
int *a = new int(3);
int *b = new int[3]();
cout << *a << b[0];
>>>
>> 30
~ Cả hai đều cấp 3 số nguyên.
* §new int(3)§ là **một** số có giá trị 3. Truy cập a[1] là vượt vùng nhớ.
### delete không xóa con trỏ
~ Sau §delete p;§ thì p bằng NULL.
* p vẫn giữ địa chỉ cũ (con trỏ treo). Phải tự gán §p = NULL§. Riêng §delete§ một con trỏ NULL thì an toàn, không làm gì.
### Hai con trỏ, một vùng nhớ
~ Có p và q thì phải delete cả hai.
* Nếu §q = p§ thì chỉ có một vùng nhớ. delete cả hai là giải phóng hai lần, chương trình có thể sập.
### sizeof không biết mảng động dài bao nhiêu
<<<
int *p = new int[100];
cout << sizeof(p) << " " << sizeof(*p);
delete[] p;
>>>
>> 8 4
~ sizeof(p) là 400.
* p chỉ là con trỏ. Kích thước mảng động phải tự nhớ trong một biến.
### Mất địa chỉ gốc
~ §p++§ rồi §delete[] p§ vẫn giải phóng được mảng.
* Phải trả đúng địa chỉ mà §new§ đã cho. Muốn duyệt bằng §++§ thì dùng một con trỏ phụ.
### malloc không gọi hàm tạo
<<<
struct A { int x; A() { x = 7; cout << "tao "; } };
int main() {
    A *p = (A*)malloc(sizeof(A));
    A *q = new A;
    cout << q->x;
    free(p); delete q;
}
>>>
>> tao 7
~ In "tao" hai lần.
* Chỉ §new§ mới gọi hàm tạo. §p->x§ đang là rác.
@quiz
? Cho biết kết quả trên màn hình:
<<<
int *p = new int[4]{1, 2, 3, 4};
int *q = p + 1;
*q = *(q + 1) + p[0];
cout << p[1] << q[1];
delete[] p;
>>>
= 43
- 34
- 42
- 23
! §*(q + 1)§ là p[2] = 3, cộng p[0] = 1 được 4, ghi vào p[1]. q[1] là p[2] = 3.
? Đoạn mã nào giải phóng **đúng** mảng §int *p = new int[5];§ ?
= int *q = p; delete[] q;
- delete p;
- p++; delete[] p;
- free(p);
! q giữ đúng địa chỉ gốc nên §delete[] q§ hợp lệ. Tên con trỏ nào không quan trọng, quan trọng là địa chỉ và dạng §[]§.
? Cho biết kết quả trên màn hình:
<<<
void f(int *&p) { p = new int(8); }
void g(int *p) { p = new int(9); }
int main() { int a = 1; int *p = &a; f(p); g(p); cout << *p << a; }
>>>
= 81
- 91
- 11
- 88
! f nhận tham chiếu tới con trỏ nên đổi được p. g chỉ đổi bản sao. a không ai đụng tới.
? Cho biết kết quả trên màn hình:
<<<
int *a = new int[3]();
for (int i = 0; i < 3; i++) *(a + i) += i * 2;
int *b = a; a = new int[3]();
cout << a[2] << b[2];
>>>
= 04
- 44
- 40
- 00
! a chuyển sang mảng mới toàn 0, b vẫn giữ mảng cũ 0 2 4.
`);
Bai('ham', String.raw`
@trap
### Quên nhận giá trị trả về
<<<
int tang(int x) { x++; return x; }
int main() { int a = 5; tang(a); cout << a; }
>>>
>> 5
~ Hàm có return nên a thành 6.
* Giá trị trả về bị bỏ đi. Phải viết §a = tang(a);§.
### Trộn tham trị và tham chiếu trong một danh sách
<<<
void f(int &x, int y) { x = y; y = 0; }
int main() { int a = 1, b = 2; f(a, b); cout << a << b; }
>>>
>> 22
~ b bị gán 0.
* Dấu §&§ chỉ áp dụng cho đúng tham số đứng sau nó. y là bản sao.
### Truyền cùng một biến vào hai tham chiếu
<<<
void f(int &x, int &y) { x += 1; y *= 2; }
int main() { int a = 3; f(a, a); cout << a; }
>>>
>> 8
~ Mỗi tham số một biến riêng, kết quả là 4 hoặc 6.
* x và y đều là a: (3 + 1) · 2 = 8.
### Hoán vị nhìn thì đúng mà sai
<<<
void sw(int a, int b) { int t = a; a = b; b = t; cout << a << b << " "; }
int main() { int a = 1, b = 2; sw(a, b); cout << a << b; }
>>>
>> 21 12
~ In 21 hai lần.
* Trong hàm thì đã đổi, nhưng chỉ là bản sao. Tên biến giống nhau không làm chúng thành một.
### return đầu tiên là hết
<<<
int f(int x) { if (x > 0) return 1; if (x > 5) return 2; return 3; }
int main() { cout << f(10) << f(-1); }
>>>
>> 13
~ 10 lớn hơn 5 nên trả về 2.
* Gặp §return 1§ là thoát, điều kiện sau không được xét.
### Thứ tự tính tham số
~ §f(i++, i++)§ tính từ trái sang phải.
* Thứ tự tính tham số không được quy định. Mỗi trình biên dịch có thể khác nhau.
@quiz
? Cho biết kết quả trên màn hình:
<<<
int f(int a, int &b) { a = a + b; b = a - b; return a; }
int main() { int x = 2, y = 5; int z = f(x, y); cout << x << y << z; }
>>>
= 227
- 757
- 257
- 727
! Trong hàm a = 7, b = 7 − 5 = 2. x truyền tham trị nên vẫn là 2, y = 2, z = 7.
? Cho biết kết quả trên màn hình:
<<<
void f(int *p) { *p = 5; p = NULL; }
int main() { int a = 1; int *q = &a; f(q); cout << *q << (q == NULL); }
>>>
= 50
- 10
- 51
- Chương trình bị lỗi khi chạy
! §*p = 5§ sửa a thật. §p = NULL§ chỉ sửa bản sao con trỏ, q vẫn trỏ a.
? Cho biết kết quả trên màn hình:
<<<
void f(int a[3]) { a[0] = 9; int b[3] = {7, 7, 7}; a = b; a[1] = 8; }
int main() { int m[3] = {1, 2, 3}; f(m); cout << m[0] << m[1]; }
>>>
= 92
- 98
- 78
- 12
! §a[0] = 9§ sửa mảng gốc. Sau §a = b§, con trỏ a sang mảng b nên §a[1] = 8§ không còn ảnh hưởng m.
? Cho biết kết quả trên màn hình:
<<<
int f(int x) { return x * 2; }
int g(int x) { return x + 3; }
int main() { int (*p)(int) = f; int a = p(4); p = g; cout << a << p(a) << f(g(1)); }
>>>
= 8118
- 8115
- 1488
- 878
! a = 8, p(a) = g(8) = 11, f(g(1)) = f(4) = 8. In liền thành 8118.
`);
Bai('pham-vi-de-quy', String.raw`
@trap
### Khai báo lại trong khối
<<<
int main() {
    int x = 1;
    if (x) { int x = 5; x++; }
    cout << x;
}
>>>
>> 1
~ x thành 6.
* Có chữ §int§ là tạo biến mới. Bỏ §int§ đi thì x ngoài mới đổi. Luôn tìm chữ §int§ trước khi tính.
### static chỉ khởi tạo một lần
<<<
int f() { static int x = 5; x = x + 1; return x; }
int g() { static int x; x = 5; return ++x; }
int main() { f(); g(); cout << f() << g(); }
>>>
>> 76
~ Cả hai đều cho 7.
* §static int x = 5;§ chỉ chạy lần đầu. Còn §x = 5;§ viết riêng là lệnh gán thường, chạy ở **mọi** lần gọi.
### Biến toàn cục bị che bởi tham số
<<<
int n = 3;
void f(int n) { n = 10; }
int main() { f(n); cout << n; }
>>>
>> 3
~ Hàm sửa biến toàn cục n.
* Tham số n che n toàn cục. Muốn sửa phải viết §::n = 10§.
### Macro với ++
<<<
#define MAX(a,b) ((a) > (b) ? (a) : (b))
int main() { int x = 5, y = 3; int z = MAX(x++, y); cout << x << z; }
>>>
>> 76
~ x tăng một lần, z = 5.
* Thay văn bản: §((x++) > (y) ? (x++) : (y))§. x tăng hai lần, z nhận 6.
### Dấu chấm phẩy trong #define
~ §#define N 10;§ vẫn dùng bình thường.
* §N§ được thay bằng §10;§ nên §int a[N];§ thành §int a[10;];§ và báo lỗi.
### In trước hay sau lời gọi đệ quy
<<<
void f(int n) { if (n == 0) return; cout << n; f(n - 1); cout << n; }
int main() { f(3); }
>>>
>> 321123
~ In 321.
* Lệnh sau lời gọi vẫn còn nợ, sẽ chạy trên đường quay về.
### Quên return ở nhánh đệ quy
~ §int f(int n) { if (n == 0) return 0; f(n - 1); }§ trả về 0.
* Nhánh thứ hai không có §return§ nên giá trị trả về không xác định.
@quiz
? Cho biết kết quả trên màn hình:
<<<
int x = 5;
int f() { return x++; }
int main() { int x = 1; x = f() + f(); cout << x << ::x; }
>>>
= 117
- 107
- 115
- 27
! f dùng x toàn cục: trả về 5 rồi 6, tổng 11 gán cho x cục bộ. x toàn cục thành 7.
? Cho biết kết quả trên màn hình:
<<<
#define DOI(x) x+x
int main() { cout << DOI(3) * 2; }
>>>
= 9
- 12
- 6
- 18
! §3+3*2§ = 9. Macro phải có ngoặc bao cả biểu thức: §((x)+(x))§.
? Cho biết kết quả trên màn hình:
<<<
void f(int n) { if (n > 0) { f(n / 2); cout << n % 2; } }
int main() { f(10); }
>>>
= 1010
- 0101
- 10
- 5210
! In sau lời gọi nên bit cao in trước: đây là đổi 10 sang nhị phân.
? Cho biết kết quả trên màn hình:
<<<
int f(int n) { static int d = 0; d++; if (n <= 1) return d; f(n - 1); return d; }
int main() { cout << f(3); cout << f(2); }
>>>
= 35
- 32
- 11
- 36
! d dùng chung cho mọi lời gọi và không về 0: lần đầu 3 lời gọi, lần sau thêm 2 thành 5.
`);
Bai('struct', String.raw`
@trap
### enum không tự kiểm tra và không tự in tên
<<<
enum Mau { DO = 1, XANH, VANG };
int main() { Mau m = XANH; cout << m << m + 1; }
>>>
>> 23
~ In ra XANH.
* enum là số nguyên. In ra số, và §m + 1§ là int chứ không còn là Mau.
### enum tiếp tục đếm từ giá trị vừa đặt
<<<c
enum E { A, B = 5, C, D = 1, F };
printf("%d %d %d", A, C, F);
>>>
>> 0 6 2
~ F là 7 hoặc 4.
* Mỗi tên bằng tên **ngay trước nó** cộng 1, bất kể lớn nhỏ.
### Đệm nằm ở cuối struct
<<<
struct A { double d; char c; };
int main() { cout << sizeof(A); }
>>>
>> 16
~ 8 + 1 = 9, không có gì phía sau nên không cần đệm.
* Tổng cỡ phải chia hết cho 8 để khi xếp thành mảng, phần tử sau vẫn đúng lề.
### Mảng char chỉ cần lề 1
<<<
struct A { char s[5]; char c; };
struct B { char s[5]; int n; };
int main() { cout << sizeof(A) << " " << sizeof(B); }
>>>
>> 6 12
~ Cỡ luôn là bội của 4 hoặc 8.
* Chỉ tính theo thành phần có lề lớn nhất. A toàn char nên không đệm. B: 5 + 3 đệm + 4.
### Struct chứa con trỏ: gán là dùng chung
<<<
struct S { int *p; int n; };
int main() {
    int v = 1; S a = {&v, 1}, b = a;
    *b.p = 9; b.n = 9;
    cout << *a.p << a.n;
}
>>>
>> 91
~ b là bản sao nên a không đổi gì.
* n được chép riêng, còn p chép địa chỉ nên hai bên cùng trỏ tới v.
### union ghi đè
<<<
union U { int i; char c; };
int main() { U u; u.i = 65; u.c = 'B'; cout << u.i; }
>>>
>> 66
~ i vẫn là 65.
* c chiếm byte thấp của i. Ghi §'B'§ = 66 làm i = 66.
@quiz
? Cho biết kết quả trên màn hình:
<<<
struct A { char a; double b; char c; };
struct B { double b; char a; char c; };
int main() { cout << sizeof(A) << sizeof(B); }
>>>
= 2416
- 1010
- 1616
- 2424
! A: 1 + 7 đệm + 8 + 1 + 7 đệm = 24. B: 8 + 1 + 1 + 6 đệm = 16.
? Cho biết kết quả trên màn hình:
<<<
struct P { int x; };
P f(P a) { a.x += 5; return a; }
int main() { P p = {1}; P q = f(p); cout << p.x << q.x; f(q).x; cout << q.x; }
>>>
= 166
- 666
- 1611
- 161
! f sửa bản sao và trả bản sao về. p vẫn là 1, q là 6. Lần gọi sau bỏ kết quả nên q không đổi.
? Cho biết kết quả trên màn hình:
<<<
struct P { int x, y; };
int main() { P a[2] = {{1, 2}, {3, 4}}; P *p = a;
  p++; p->x += 10; cout << a[0].x << a[1].x << (*p).y; }
>>>
= 1134
- 11134
- 1132
- 1114
! §p++§ nhảy cả một struct sang a[1]. a[1].x = 13, a[1].y = 4: in "1", "13", "4".
? Cho biết kết quả trên màn hình:
<<<
struct Node { int d; Node *next; };
int main() { Node c = {3, NULL}, b = {2, &c}, a = {1, &b};
  a.next = a.next->next; cout << a.next->d << b.next->d; }
>>>
= 33
- 23
- 32
- 22
! a bỏ qua b, nối thẳng tới c. Nút b vẫn tồn tại và vẫn trỏ tới c.
`);
Bai('tep', String.raw`
@trap
### while (!feof(f)) xử lý thừa một lần
<<<c
FILE *f = fopen("n.txt", "w"); fprintf(f, "1 2 3 "); fclose(f);
f = fopen("n.txt", "r");
int x, s = 0;
while (!feof(f)) { fscanf(f, "%d", &x); s += x; }
fclose(f);
printf("%d", s);
>>>
>> 9
~ Tổng là 6.
* Đọc xong số 3, chương trình chưa biết đã hết tệp. Vòng lặp chạy thêm một lần, đọc thất bại, x vẫn là 3 và bị cộng lại.
### a+ luôn ghi ở cuối
<<<c
FILE *f = fopen("a.txt", "w"); fputs("ABC", f); fclose(f);
f = fopen("a.txt", "a+");
fseek(f, 0, SEEK_SET);
fputc('x', f); fclose(f);
f = fopen("a.txt", "r"); char s[9]; fgets(s, 9, f); fclose(f);
printf("%s", s);
>>>
>> ABCx
~ Đã nhảy về đầu nên thành xBC.
* Với chế độ a, mọi lần ghi đều bị đẩy xuống cuối tệp, §fseek§ chỉ có tác dụng cho việc đọc.
### r+ và w+ khác nhau một trời một vực
~ Cả hai đều đọc ghi được nên thay nhau được.
* §w+§ xóa sạch tệp cũ ngay khi mở. §r+§ giữ nguyên nhưng báo lỗi nếu tệp chưa có.
### fgets giữ ký tự xuống dòng
<<<c
FILE *f = fopen("d.txt", "w"); fputs("abc\nde", f); fclose(f);
f = fopen("d.txt", "r"); char s[10];
fgets(s, 10, f); fclose(f);
printf("%d", (int)strlen(s));
>>>
>> 4
~ Dòng đầu là abc nên độ dài 3.
* §'\n'§ cũng nằm trong s. Vì vậy so §strcmp(s, "abc")§ sẽ không bằng 0.
### fgets đọc tối đa n − 1 ký tự
~ §fgets(s, 4, f)§ đọc 4 ký tự.
* Chỉ 3, vì phải dành một ô cho §'\0'§.
### fgetc phải nhận bằng int
~ Dùng §char c = fgetc(f)§ là đủ.
* §EOF§ là −1, một giá trị int. Lưu vào char có thể nhầm với ký tự mã 255 hoặc không bao giờ bằng EOF.
@quiz
? Cho biết kết quả trên màn hình:
<<<c
FILE *f = fopen("q1.txt", "w"); fputs("HELLO", f); fclose(f);
f = fopen("q1.txt", "r"); char s[10];
fgets(s, 4, f);
printf("%s%c", s, fgetc(f)); fclose(f);
>>>
= HELL
- HELLO
- HELLL
- HEL
! §fgets§ lấy 3 ký tự "HEL", vị trí dịch tới chỉ số 3, §fgetc§ đọc tiếp được 'L'.
? Cho biết kết quả trên màn hình:
<<<c
FILE *f = fopen("q2.txt", "w"); fputs("one", f); fclose(f);
f = fopen("q2.txt", "w"); fputs("two", f); fclose(f);
f = fopen("q2.txt", "a"); fputs("3", f); fclose(f);
f = fopen("q2.txt", "r"); char s[20]; fgets(s, 20, f); fclose(f);
printf("%s", s);
>>>
= two3
- onetwo3
- 3
- one3
! Lần mở "w" thứ hai xóa mất "one". "a" nối vào cuối.
? Cho biết kết quả trên màn hình:
<<<c
FILE *f = fopen("q3.txt", "w+"); fputs("012345", f);
fseek(f, -2, SEEK_END); int a = fgetc(f);
fseek(f, 1, SEEK_SET); int b = fgetc(f);
printf("%c%c%ld", a, b, ftell(f)); fclose(f);
>>>
= 412
- 311
- 511
- 402
! Lùi 2 từ cuối là ký tự '4'. Vị trí 1 là '1', đọc xong vị trí thành 2.
? Vì sao §while ((c = fgetc(f)) != EOF)§ cần cặp ngoặc quanh phép gán?
= Vì != ưu tiên hơn =, thiếu ngoặc thì c chỉ nhận 0 hoặc 1
- Vì fgetc trả về con trỏ
- Vì EOF là hằng ký tự
- Không cần, chỉ để dễ đọc
! Thiếu ngoặc, máy tính hiểu §c = (fgetc(f) != EOF)§.
`);
Bai('cpp-moi', String.raw`
@trap
### Gán tham chiếu là gán giá trị
<<<
int a = 1, b = 2;
int &r = a;
r = b;
r = 7;
cout << a << b;
>>>
>> 72
~ r chuyển sang b nên b = 7.
* Tham chiếu gắn chết với a. Hai lệnh gán đều đổ vào a.
### int& r = a và int r = a chỉ khác một dấu
<<<
int a = 1;
int x = a; int &y = a;
x = 5; y = 6;
cout << a;
>>>
>> 6
~ x và y đều đổi a.
* Chỉ y là tham chiếu.
### Ghi const một nửa
~ §const int &r = a;§ thì a không đổi được nữa.
* Chỉ không sửa được **qua r**. Vẫn viết §a = 5§ được, và khi đó r cũng thấy 5.
### Nạp chồng với tham số mặc định
~ Có hai hàm §f(int)§ và §f(int, int = 5)§ là lỗi ngay khi định nghĩa.
* Định nghĩa thì hợp lệ. Lỗi mơ hồ chỉ xuất hiện khi gọi §f(5)§. Nếu trong main chỉ có §f(5, 6)§ thì chạy bình thường.
### 0 và NULL khi nạp chồng
<<<
void f(int) { cout << "int"; }
void f(int*) { cout << "ptr"; }
int main() { f(0); f(nullptr); }
>>>
>> intptr
~ 0 là con trỏ NULL nên gọi bản con trỏ.
* 0 khớp chính xác với int. Đó là lý do C++11 thêm §nullptr§.
### cout in bool và char
<<<
bool b = 5;
char c = 66;
cout << b << c << (b + b);
>>>
>> 1B2
~ In 5, 66 và true.
* bool chỉ giữ 0 hoặc 1. char in ra ký tự. Cộng hai bool ra int.
### Tham chiếu tới số khác kiểu
~ §double d = 1; int &r = d;§ chạy được, có làm tròn.
* Lỗi biên dịch. Còn §const int &r = d;§ thì hợp lệ, nhưng r gắn với một bản tạm, không phải d.
@quiz
? Cho biết kết quả trên màn hình:
<<<
int a[3] = {1, 2, 3};
for (int x : a) x *= 2;
for (int &x : a) x += 1;
cout << a[0] << a[1] << a[2];
>>>
= 234
- 357
- 123
- 246
! Vòng đầu sửa bản sao nên vô ích. Vòng sau dùng tham chiếu nên sửa mảng thật.
? Cho biết kết quả trên màn hình:
<<<
void f(int a) { cout << "A"; }
void f(int a, int b = 5) { cout << "B"; }
int main() { f(1, 2); }
>>>
= B
- Báo lỗi
- A
- AB
! Lời gọi có 2 tham số chỉ khớp bản thứ hai, không có gì mơ hồ. Đừng thấy cặp hàm này là chọn "Báo lỗi" ngay.
? Cho biết kết quả trên màn hình:
<<<
int x = 1, y = 2;
int &r = x, z = y;
r = 5; z = 6;
cout << x << y;
>>>
= 52
- 56
- 12
- 16
! Trong §int &r = x, z = y;§ chỉ r là tham chiếu, z là biến int thường.
? Cho biết kết quả khi biên dịch:
<<<e
void f(int &x) { x++; }
int main() { f(3); cout << "OK"; }
>>>
= Báo lỗi
- OK
- 4
- 3
! Tham chiếu thường không gắn được với hằng số. Đổi thành §const int &x§ thì gọi được, nhưng khi đó §x++§ lại sai.
`);
Bai('lop', String.raw`
@trap
### Một dấu ngoặc biến đối tượng thành hàm
<<<
struct A { A() { cout << "A"; } };
int main() { A x(); A y; }
>>>
>> A
~ In AA.
* §A x();§ là khai báo hàm tên x trả về A. Chỉ y là đối tượng.
### Con trỏ không tạo đối tượng
<<<
struct A { A() { cout << "+"; } ~A() { cout << "-"; } };
int main() { A *p, *q = new A; A a[2]; }
>>>
>> +++--
~ Bốn dấu cộng, bốn dấu trừ.
* p không tạo gì. §new A§ một dấu +, mảng hai dấu +. Không có §delete§ nên chỉ hủy hai phần tử mảng.
### Tham số trùng tên thành phần
<<<
class A { int x; public:
    A(int x) { x = x; }
    A(int x, int) : x(x) {}
    int get() { return x; } };
int main() { A b(7, 0); cout << b.get(); }
>>>
>> 7
~ §A(int x) { x = x; }§ cũng gán được cho thành phần.
* Nó gán tham số cho chính nó, thành phần vẫn là rác. Phải viết §this->x = x§. Riêng trong danh sách khởi tạo, §x(x)§ lại đúng: ngoài là thành phần, trong ngoặc là tham số.
### Thứ tự khởi tạo theo khai báo
<<<
struct M { M(int i) { cout << i; } };
struct A { M a, b; A() : b(1), a(2) {} };
int main() { A x; }
>>>
>> 21
~ In 12 theo thứ tự viết.
* a khai báo trước nên khởi tạo trước, dù viết sau.
### Trả về và truyền bằng tham trị
<<<
struct A { A() { cout << "T"; } A(const A&) { cout << "C"; } };
void f(A x) {} void g(A &x) {} void h(A *x) {}
int main() { A a; f(a); g(a); h(&a); A b = a; A c; c = a; }
>>>
>> TCCT
~ Mỗi lần dùng a là một lần sao chép.
* Chỉ f(a) và §A b = a§ gọi hàm tạo sao chép. §c = a§ là phép gán, không gọi hàm tạo nào.
### Đối tượng tạm chết ngay cuối câu lệnh
<<<
struct A { A() { cout << "1"; } ~A() { cout << "0"; } };
int main() { A(); cout << "|"; A x; cout << "|"; }
>>>
>> 10|1|0
~ Đối tượng nào cũng sống tới hết main.
* §A();§ tạo đối tượng không tên, hủy ngay khi câu lệnh kết thúc.
@quiz
? Cho biết kết quả trên màn hình:
<<<
class A { int n; public: A(int k) : n(k) { cout << n; } ~A() { cout << n; } };
int main() { for (int i = 1; i <= 2; i++) A a(i); A b(3); }
>>>
= 112233
- 122133
- 123321
- 123123
! Mỗi lần lặp là một khối riêng: a được tạo rồi hủy ngay trong lần lặp đó.
? Cho biết kết quả trên màn hình:
<<<
class A { public: A() { cout << "D"; } A(int) { cout << "I"; } A(const A&) { cout << "C"; } };
int main() { A a; A b(5); A c = b; A *p = &a; A d(*p); }
>>>
= DICC
- DICD
- DIC
- DICCC
! §*p§ là đối tượng a nên §d(*p)§ là sao chép. Bản thân p không tạo gì.
? Cho biết kết quả trên màn hình:
<<<
class A { public: int x; A(int v = 1) : x(v) {} };
int main() { A a[3] = {5, 6}; cout << a[0].x << a[1].x << a[2].x; }
>>>
= 561
- 560
- 111
- 566
! Hai phần tử đầu dùng hàm tạo chuyển kiểu từ int. Phần tử thiếu gọi hàm tạo mặc định, x = 1, không phải 0.
? Cho biết kết quả trên màn hình:
<<<
class A { public: ~A() { cout << "~"; } };
A g;
int main() { static A s; { A t; } cout << "M"; }
>>>
= ~M~~
- ~~~M
- M~~~
- ~M
! t hủy khi hết khối. Biến toàn cục và biến static sống tới hết chương trình, hủy sau khi main kết thúc.
`);
Bai('toan-tu-lop', String.raw`
@trap
### Quên trả về tham chiếu
<<<
class A { public: int x; A(int a) : x(a) {}
    A add(int k) { x += k; return *this; } };
int main() { A a(1); a.add(2).add(3); cout << a.x; }
>>>
>> 3
~ 1 + 2 + 3 = 6.
* add trả về **bản sao**. Lần cộng thứ hai rơi vào bản sao. Chỉ khi kiểu trả về là §A&§ mới được 6.
### ++ hậu tố với đối tượng
<<<
class D { public: int i; D(int k) : i(k) {}
    D operator++(int) { D c = *this; i++; return c; }
    D &operator++() { i++; return *this; } };
int main() { D x(1); D y = x++; D z = ++x; cout << x.i << y.i << z.i; }
>>>
>> 313
~ Bản có tham số int là ++x.
* Có §int§ là **hậu tố**. y nhận giá trị cũ 1, z nhận giá trị mới 3.
### Toán tử không bắt buộc đúng nghĩa
~ §a - b§ chắc chắn là phép trừ.
* Đề có thể định nghĩa §operator-§ thành phép cộng. Luôn đọc thân hàm.
### Thứ tự toán hạng
<<<
class V { public: int x; V(int a) : x(a) {}
    V operator-(const V &o) const { return V(o.x - x); } };
int main() { V a(10), b(3); cout << (a - b).x; }
>>>
>> -7
~ 10 − 3 = 7.
* Trong lớp, §x§ là toán hạng **trái** (a), §o.x§ là toán hạng phải (b). Ở đây viết ngược.
### Đếm static quên hàm tạo sao chép
<<<
class C { public: static int n; C() { n++; } ~C() { n--; } };
int C::n = 0;
void f(C x) {}
int main() { C a; f(a); cout << C::n; }
>>>
>> 0
~ Còn a nên n = 1.
* Bản sao khi truyền vào f được tạo bằng hàm tạo sao chép mặc định, không tăng n. Nhưng khi hủy lại giảm n.
### 5 + a khác a + 5
~ Đã có §operator+(int)§ trong lớp thì §5 + a§ cũng chạy.
* Toán hạng trái là int, không phải đối tượng, nên báo lỗi. Cần hàm bạn §operator+(int, const A&)§.
### friend không có tính hai chiều
~ A là bạn của B thì B cũng đọc được private của A.
* Tình bạn chỉ một chiều, không bắc cầu và không được kế thừa.
@quiz
? Cho biết kết quả trên màn hình:
<<<
class A { public: int x; A(int a) : x(a) {}
  A operator+(const A &b) { return A(x * 10 + b.x); } };
int main() { A a(1), b(2), c(3); cout << (a + b + c).x; }
>>>
= 123
- 6
- 33
- 321
! Kết hợp từ trái: (1·10 + 2) = 12, rồi 12·10 + 3 = 123.
? Cho biết kết quả khi biên dịch:
<<<e
class A { int x; public: A(int a) : x(a) {}
  A operator+(int k) { return A(x + k); } };
int main() { A a(1); a = 5 + a; cout << "OK"; }
>>>
= Báo lỗi
- OK
- 6
- 1
! §5 + a§ cần một hàm nhận int bên trái. Hàm thành viên chỉ dùng được cho §a + 5§.
? Cho biết kết quả trên màn hình:
<<<
class A { public: static int s; int k; A() { k = ++s; } };
int A::s = 0;
int main() { A a, b, c; a.s = 10; A d; cout << a.k << c.k << d.k << b.s; }
>>>
= 131111
- 13411
- 13114
- 1011
! k riêng từng đối tượng: a.k = 1, c.k = 3. §a.s = 10§ đổi biến chung, d.k = 11 và s = 11. In "1","3","11","11".
? Cho biết kết quả trên màn hình:
<<<
class A { int x; public: A(int a) : x(a) {}
  int f() { return x; }
  int f() const { return x * 10; } };
int main() { A a(1); const A b(2); const A &c = a; cout << a.f() << b.f() << c.f(); }
>>>
= 12010
- 1201
- 102010
- 122
! Hai hàm f cùng tồn tại nhờ khác §const§. c là tham chiếu hằng nên dùng bản const dù a không phải hằng: 1, 20, 10.
`);
Bai('ke-thua', String.raw`
@trap
### Quên gọi hàm tạo của cha
<<<
class A { public: int x; A() : x(0) {} A(int a) : x(a) {} };
class B : public A { public: B(int a) { } };
int main() { B b(5); cout << b.x; }
>>>
>> 0
~ B(5) thì x = 5.
* Không viết §: A(a)§ nên hàm tạo rỗng của A được gọi.
### Gọi A(a) trong thân hàm là vô ích
<<<
class A { public: int x; A(int a = 0) : x(a) {} };
class B : public A { public: B(int a) { A(a + 1); } };
int main() { B b(5); cout << b.x; }
>>>
>> 0
~ Gọi hàm tạo ở đâu cũng như nhau.
* Trong thân hàm, §A(a + 1);§ chỉ tạo một đối tượng tạm rồi hủy, không đụng tới phần A của b.
### Thành phần trùng tên
<<<
struct A { int x = 1; };
struct B : A { int x = 2; int f() { return x * 10 + A::x; } };
int main() { B b; A *p = &b; cout << b.x << p->x << b.f(); }
>>>
>> 2121
~ Chỉ có một x.
* b có **hai** x. Biến thành phần không bao giờ đa hình: qua con trỏ A thì thấy x của A.
### private không được truy cập nhưng vẫn chiếm chỗ
<<<
class A { int x, y; };
class B : public A { int z; };
int main() { cout << sizeof(B); }
>>>
>> 12
~ x, y là private nên không có trong B.
* B vẫn chứa đủ x và y, chỉ là không gọi tên trực tiếp được.
### Gán con cho cha bị cắt
<<<
struct A { int a = 1; }; struct B : A { int b = 2; };
int main() { B y; y.a = 7; A x = y; cout << x.a << sizeof(x); }
>>>
>> 74
~ x giữ cả phần b.
* x chỉ là A, 4 byte. Chép phần a, bỏ phần b.
### Kế thừa public vẫn che hàm cùng tên
~ Khác tham số thì hai hàm nạp chồng lẫn nhau, dù ở hai lớp.
* Nạp chồng chỉ xảy ra trong **cùng một phạm vi**. Ở lớp con thì là che. Muốn giữ cả hai: §using A::f;§ trong lớp con.
@quiz
? Cho biết kết quả trên màn hình:
<<<
class A { public: A(int x = 9) { cout << x; } ~A() { cout << "a"; } };
class B : public A { A m; public: B(int x) : m(x) { cout << "B"; } ~B() { cout << "b"; } };
int main() { B b(1); }
>>>
= 91Bbaa
- 19Bbaa
- 11Bbaa
- 91Baab
! Phần cha dựng trước với giá trị mặc định 9 (không ai truyền x cho nó), rồi m(1), rồi thân B. Hủy: b, m, phần cha.
? Cho biết kết quả trên màn hình:
<<<
class A { protected: int x; public: A() : x(1) {} };
class B : public A { public: void f() { x = 5; } int g() { return x; } };
int main() { B b, c; b.f(); cout << b.g() << c.g(); }
>>>
= 51
- 55
- 11
- Báo lỗi
! protected cho phép lớp con dùng. Mỗi đối tượng có phần A riêng nên c không đổi.
? Cho biết kết quả trên màn hình:
<<<
struct A { void f(int) { cout << "A"; } };
struct B : A { using A::f; void f(double) { cout << "B"; } };
int main() { B b; b.f(1); b.f(1.5); }
>>>
= AB
- BB
- AA
- Báo lỗi
! Nhờ §using A::f§, hai hàm nằm cùng phạm vi nên được nạp chồng. Bỏ dòng đó đi thì in BB, vì 1 được đổi sang double.
? Cho biết kết quả trên màn hình:
<<<
struct A { void f(int) { cout << "A"; } };
struct B : A { void f(double) { cout << "B"; } };
int main() { B b; b.f(1); A &r = b; r.f(1); }
>>>
= BA
- AA
- AB
- BB
! b.f(1): f của A bị che, chỉ còn f(double). r kiểu A nên chỉ thấy f của A.
`);
Bai('da-hinh', String.raw`
@trap
### virtual đặt ở lớp con là quá muộn
<<<
struct A { void f() { cout << "A"; } };
struct B : A { virtual void f() { cout << "B"; } };
struct C : B { void f() { cout << "C"; } };
int main() { C c; A *p = &c; B *q = &c; p->f(); q->f(); }
>>>
>> AC
~ Có chữ virtual ở đâu đó thì đều đa hình.
* Xét **lớp của con trỏ**. Trong A, f không virtual nên p gọi A::f. Từ B trở xuống mới có đa hình.
### Khác const là hàm khác
<<<
struct A { virtual void f() const { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { B b; A *p = &b; p->f(); b.f(); }
>>>
>> AB
~ Cùng tên, cùng tham số nên là ghi đè.
* Thiếu §const§ nên B::f là hàm mới. Đây là lỗi mà §override§ phát hiện giúp.
### Ghi rõ A:: thì tắt đa hình
<<<
struct A { virtual void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { A *p = new B; p->f(); p->A::f(); }
>>>
>> BA
~ Đã virtual thì luôn gọi bản của B.
* Toán tử §::§ chỉ đích danh một bản.
### Gán đối tượng qua con trỏ không đổi kiểu
<<<
struct A { virtual void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { A a; B b; A *p = &a; *p = b; p->f(); p = &b; p->f(); }
>>>
>> AB
~ §*p = b§ biến a thành B.
* Đó là chép phần A của b vào a. a vẫn là A. Chỉ §p = &b§ mới đổi đối tượng được trỏ.
### Tham số mặc định theo kiểu con trỏ
<<<
struct A { virtual void f(int x = 1) { cout << "A" << x; } };
struct B : A { void f(int x = 2) { cout << "B" << x; } };
int main() { B b; A *p = &b; p->f(); b.f(); }
>>>
>> B1B2
~ In B2B2.
* Thân hàm lấy theo đối tượng (B), giá trị mặc định lấy theo con trỏ (A).
### Hàm thường gọi hàm ảo
~ Hàm g không virtual nên mọi thứ bên trong g đều theo lớp cha.
* Bản thân g theo lớp cha, nhưng lời gọi f() bên trong g vẫn đi qua §this§ và có đa hình.
### private không ngăn được ghi đè
~ Hàm private ở lớp con thì con trỏ cha không gọi được.
* Quyền truy cập xét theo kiểu con trỏ. Nếu f là public trong A thì §p->f()§ vẫn chạy bản của B dù B để private.
@quiz
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual void f() { cout << "A"; } void g() { cout << "a"; } };
class B : public A { public: void f() { cout << "B"; } virtual void g() { cout << "b"; } };
class C : public B { public: void f() { cout << "C"; } void g() { cout << "c"; } };
int main() { A *p = new C; B *q = new C; p->f(); p->g(); q->f(); q->g(); }
>>>
= CaCc
- CcCc
- CaCb
- AaCc
! g không virtual trong A nên p->g() in a. Trong B, g đã virtual nên q->g() in c.
? Cho biết kết quả trên màn hình:
<<<
class A { public: A() { f(); } virtual void f() { cout << "A"; } virtual ~A() { f(); } };
class B : public A { public: B() { f(); } void f() { cout << "B"; } ~B() { f(); } };
int main() { A *p = new B; delete p; }
>>>
= ABBA
- BBBB
- AABB
- ABAB
! Trong hàm tạo và hàm hủy của lớp nào thì hàm ảo dùng bản của lớp đó: tạo A, tạo B, hủy B, hủy A.
? Cho biết kết quả trên màn hình:
<<<
class A { public: virtual int v() { return 1; } int s() { return v() * 10; } };
class B : public A { public: int v() { return 2; } int s() { return v() * 100; } };
int main() { B b; A &r = b; A c = b; cout << r.s() << c.s(); }
>>>
= 2010
- 200100
- 1010
- 20020
! r.s(): s của A, nhưng v là của B → 20. c là đối tượng A thật (bị cắt) → 10.
? Cho biết kết quả khi biên dịch:
<<<e
class S { public: virtual int dt() = 0; virtual int cv() = 0; };
class V : public S { public: int dt() { return 4; } };
int main() { V v; cout << v.dt(); }
>>>
= Báo lỗi
- 4
- 0
- 8
! V chưa định nghĩa cv nên vẫn là lớp trừu tượng, không tạo được đối tượng.
`);
Bai('stl', String.raw`
@trap
### Ngoặc tròn, ngoặc nhọn của vector
<<<
vector<int> a(3), b{3}, c(3, 1), d{3, 1};
cout << a.size() << b.size() << c.size() << d.size();
>>>
>> 3132
~ Bốn vector như nhau về cỡ.
* Tròn là **số lượng**, nhọn là **danh sách phần tử**.
### push_back vào vector đã có cỡ
<<<
vector<int> v(3);
v.push_back(7);
cout << v.size() << v[0] << v[3];
>>>
>> 407
~ 7 nằm ở v[0].
* §v(3)§ đã có sẵn ba số 0. §push_back§ thêm vào **sau** chúng.
### insert chèn trước
<<<
vector<int> v = {1, 2, 3};
v.insert(v.end() - 1, 9);
for (int x : v) cout << x;
>>>
>> 1293
~ 9 nằm cuối.
* §end() - 1§ trỏ số 3, chèn trước nó.
### erase trong vòng lặp bỏ sót phần tử
<<<
vector<int> v = {2, 4, 5, 6};
for (int i = 0; i < (int)v.size(); i++)
    if (v[i] % 2 == 0) v.erase(v.begin() + i);
for (int x : v) cout << x;
>>>
>> 45
~ Xóa hết số chẵn, còn 5.
* Xóa 2 xong, 4 dồn vào chỗ i = 0, nhưng i đã sang 1. Hai số chẵn liền nhau thì số sau thoát.
### map tự sinh phần tử khi đọc
<<<
map<string, int> m;
if (m["x"] == 0) cout << m.size();
cout << m.count("y") << m.size();
>>>
>> 101
~ Chỉ đọc nên size vẫn 0.
* §m["x"]§ tạo phần tử mới. Muốn kiểm tra thì dùng §count§ hoặc §find§.
### sort không gồm phần tử cuối của khoảng
<<<
vector<int> v = {5, 4, 3, 2, 1};
sort(v.begin(), v.begin() + 3);
for (int x : v) cout << x;
>>>
>> 34521
~ Sắp bốn phần tử, từ 0 đến 3.
* Khoảng là [đầu, cuối), vị trí cuối **không** được tính.
### size() là số không dấu
<<<
vector<int> v;
cout << (v.size() - 1 > 0);
>>>
>> 1
~ 0 − 1 = −1, không lớn hơn 0.
* §size()§ trả về kiểu không dấu, 0 − 1 thành số khổng lồ. Vòng lặp §i < v.size() - 1§ với vector rỗng sẽ chạy loạn.
@quiz
? Cho biết kết quả trên màn hình:
<<<
vector<int> a = {1, 2, 3}, b = a;
vector<int> &c = a;
b[0] = 7; c[1] = 8; a.push_back(9);
cout << a[0] << a[1] << b.size() << c.size();
>>>
= 1834
- 7834
- 1833
- 1244
! Gán vector là chép toàn bộ, khác hẳn mảng động dùng con trỏ. c là tên khác của a.
? Cho biết kết quả trên màn hình:
<<<
set<int> s = {3, 1, 3, 2, 1};
cout << s.size() << *s.begin() << *s.rbegin();
>>>
= 313
- 531
- 331
- 513
! set bỏ phần trùng và tự sắp: 1 2 3.
? Cho biết kết quả trên màn hình:
<<<
template <class T> void f(T x) { cout << "T"; }
void f(int x) { cout << "I"; }
int main() { f(1); f('a'); f(2.0); f<int>(3); }
>>>
= ITTT
- IITT
- ITTI
- TTTT
! Hàm thường được ưu tiên khi khớp chính xác. §'a'§ khớp chính xác với template T = char. §f<int>§ ép dùng template.
? Cho biết kết quả trên màn hình:
<<<
template <class T> class K { public: static int n; K() { n++; } };
template <class T> int K<T>::n = 0;
int main() { K<int> a, b; K<double> c; cout << K<int>::n << K<double>::n; }
>>>
= 21
- 33
- 30
- 11
! §K<int>§ và §K<double>§ là hai lớp khác nhau, mỗi lớp có biến static riêng.
`);
Bai('ngoai-le', String.raw`
@trap
### Không tự đổi kiểu khi bắt
<<<
int main() {
    try { throw 3.5f; }
    catch (double d) { cout << "double"; }
    catch (float f) { cout << "float"; }
}
>>>
>> float
~ float được nâng lên double như khi gọi hàm.
* catch khớp đúng kiểu. Chỉ có ngoại lệ: con sang cha, và thêm const.
### "loi" không phải string
<<<
int main() {
    try { throw "loi"; }
    catch (string s) { cout << "string"; }
    catch (const char *s) { cout << "char*"; }
}
>>>
>> char*
~ Chuỗi thì bắt bằng string.
* Hằng chuỗi có kiểu §const char*§. Muốn ném string phải viết §throw string("loi")§.
### Ném trong catch không rơi vào catch bên cạnh
<<<
int main() {
    try {
        try { throw 1; }
        catch (int) { cout << "A"; throw 2.5; }
        catch (double) { cout << "B"; }
    } catch (double) { cout << "C"; }
}
>>>
>> AC
~ In AB vì có catch double ngay dưới.
* Các catch cùng cấp chỉ xử lý lỗi từ khối §try§ của chúng, không xử lý lỗi ném ra từ catch anh em.
### throw; và throw e;
<<<
struct A { virtual void in() { cout << "A"; } };
struct B : A { void in() { cout << "B"; } };
void f(bool k) {
    try { throw B(); }
    catch (A &e) { if (k) throw; else throw e; }
}
int main() {
    try { f(true); } catch (A &e) { e.in(); }
    try { f(false); } catch (A &e) { e.in(); }
}
>>>
>> BA
~ Hai cách ném lại như nhau.
* §throw;§ ném lại đối tượng gốc B. §throw e;§ tạo bản sao kiểu A, phần B bị cắt.
### Chia cho 0 không phải ngoại lệ C++
~ §try { int x = a / 0; } catch (...)§ bắt được lỗi chia 0.
* Chia số nguyên cho 0 là hành vi không xác định, thường làm chương trình sập. Phải tự kiểm tra rồi §throw§.
### v[10] không ném, v.at(10) mới ném
~ Truy cập vượt biên nào cũng bị bắt.
* §[]§ không kiểm tra gì cả, §catch§ không có tác dụng.
@quiz
? Cho biết kết quả trên màn hình:
<<<
void f(int n) { if (n == 0) throw n; f(n - 1); cout << n; }
int main() { try { f(2); } catch (int x) { cout << "E" << x; } cout << "X"; }
>>>
= E0X
- 12E0X
- E0
- E012X
! Ngoại lệ bỏ dở mọi lời gọi đang chờ, nên các lệnh in sau lời gọi đệ quy không bao giờ chạy.
? Cho biết kết quả trên màn hình:
<<<
struct A { int k; A(int i) : k(i) { if (i == 2) throw i; cout << "+" << k; } ~A() { cout << "-" << k; } };
int main() { try { A a(1); A b(2); A c(3); } catch (int e) { cout << "E" << e; } }
>>>
= +1-1E2
- +1-2-1E2
- +1E2-1
- +1+3-3-1E2
! b ném khi đang tạo nên coi như chưa ra đời, không có -2. a đã tạo xong nên được hủy trước khi vào catch.
? Cho biết kết quả trên màn hình:
<<<
int f() { try { throw 1; } catch (...) { return 2; } return 3; }
int main() { try { cout << f(); } catch (...) { cout << "X"; } }
>>>
= 2
- 3
- X
- 2X
! Lỗi đã được xử lý trọn trong f, bên ngoài không biết gì. §return 2§ thoát hàm luôn.
? Cho biết kết quả trên màn hình:
<<<
struct E { virtual const char *w() { return "E"; } };
struct F : E { const char *w() { return "F"; } };
int main() { try { throw F(); } catch (E e) { cout << e.w(); }
  try { throw F(); } catch (E &e) { cout << e.w(); } }
>>>
= EF
- FF
- EE
- FE
! Bắt bằng tham trị thì đối tượng bị cắt thành E. Bắt bằng tham chiếu mới giữ được đa hình.
`);
