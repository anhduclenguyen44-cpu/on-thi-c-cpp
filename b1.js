// Bài 1–6: nền tảng C. Cú pháp nội dung được mô tả ở đầu parse.js
L(String.raw`
@lesson kieu-du-lieu | Biến, kiểu dữ liệu, printf và scanf | Nền tảng C | Slide 1.2 – 1.4
@lead Mỗi biến là một ô nhớ có tên, có kiểu và có giá trị. Kiểu quyết định ô đó rộng bao nhiêu byte và dãy bit bên trong được đọc như thế nào.
@basic
### Khung một chương trình
Chương trình C luôn bắt đầu chạy từ hàm §main()§. Dòng §#include§ là chỉ thị tiền xử lý nên không có dấu chấm phẩy; còn mỗi câu lệnh đều kết thúc bằng §;§.
<<<c
#include <stdio.h>
int main() {
    float r = 2;            // khai báo và khởi tạo
    const float PI = 3.14;  // hằng: không đổi được nữa
    printf("S = %.2f\n", PI * r * r);
    return 0;
}
>>>
>> S = 12.56
### Khai báo và đặt tên biến
Cú pháp là §<kiểu> <tên>;§ và phải khai báo trước khi dùng. Tên gồm chữ, số, dấu gạch dưới, **không bắt đầu bằng số**, không trùng từ khóa, và phân biệt hoa thường: §Tong§ khác §tong§.
### Các kiểu cơ bản
| Kiểu | Cỡ thường gặp | Khoảng giá trị | Định dạng printf
| §char§ | 1 byte | −128 … 127 | §%c§ hoặc §%d§
| §unsigned char§ | 1 byte | 0 … 255 | §%u§
| §short§ | 2 byte | −32768 … 32767 | §%hd§
| §int§ | 4 byte | khoảng ±2,1 tỉ | §%d§
| §long long§ | 8 byte | khoảng ±9,2·10¹⁸ | §%lld§
| §float§ | 4 byte | 6–7 chữ số có nghĩa | §%f§
| §double§ | 8 byte | 15–16 chữ số có nghĩa | §%lf§ (scanf), §%f§ (printf)
Ký tự thực chất là số nguyên theo bảng ASCII: §'0'§ là 48, §'A'§ là 65, §'a'§ là 97.
### Nhập xuất
§printf§ nhận chuỗi định dạng rồi đến các giá trị. §scanf§ cần **địa chỉ** của biến, nên phải viết §&a§. Riêng mảng ký tự thì tên mảng đã là địa chỉ, không cần §&§.
<<<cx
int a; char ten[20];
scanf("%d", &a);     // có &
scanf("%s", ten);    // không có &, dừng ở khoảng trắng
>>>
@must
- **Chia hai số nguyên thì mất phần thập phân**: §5/2§ là 2, còn §5/2.0§ là 2.5. Muốn chia thực phải ép kiểu trước khi chia: §(float)5/2§.
- Ép §(float)(5/2)§ cho 2.0 chứ không phải 2.5, vì phép chia nguyên đã xảy ra trong ngoặc.
- Gán số thực vào số nguyên thì **cắt bỏ** phần lẻ, không làm tròn: §int i = 15.9;§ cho 15.
- Hằng ký tự dùng nháy đơn §'A'§ (1 byte), chuỗi dùng nháy kép §"A"§ (2 byte, vì có thêm §'\0'§).
- Số viết §0x1F§ là hệ 16, viết §017§ là hệ 8 (bằng 15 trong hệ 10), không phải 17.
- §sizeof("12345")§ là 6: năm ký tự cộng một §'\0'§.
- §%5.2f§ nghĩa là rộng tối thiểu 5 cột, 2 chữ số thập phân. Dấu §-§ để căn trái, số §0§ để điền số không.
@@overflow
@@print
@adv
### Số âm lưu bằng bù hai
Với 8 bit, giá trị −1 được lưu là §1111 1111§. Đọc dãy bit đó theo §unsigned char§ thì được 255. Đây chính là đáp án của bài tập 3 trong slide 1.4.
<<<c
char x = -1;
unsigned char y = (unsigned char)x;
printf("%d %d", x, y);
>>>
>> -1 255
### Tràn số
Số không dấu khi tràn sẽ quay vòng: §unsigned char§ 255 cộng 1 thành 0. Với số nguyên có dấu kiểu §int§, tràn là hành vi không xác định, không được dựa vào kết quả.
### Kiểu trong biểu thức tự nâng lên
Khi trộn kiểu, toán hạng "nhỏ" được nâng lên kiểu "lớn" hơn: §char§/§short§ → §int§ → §unsigned§ → §long§ → §float§ → §double§. Vì thế §'A' + 1§ có kiểu §int§ và bằng 66.
Bẫy khó: so sánh §int§ âm với §unsigned§. Số âm bị đổi thành số dương rất lớn.
<<<c
int a = -1; unsigned b = 1;
printf("%s", a < b ? "nho hon" : "lon hon");
>>>
>> lon hon
@quiz
? Cho biết kết quả trên màn hình:
<<<c
int a = 7, b = 2;
float c = a / b;
printf("%.1f", c);
>>>
= 3.0
- 3.5
- 4.0
- 3
! §a / b§ là phép chia hai số nguyên nên bằng 3. Sau đó 3 mới được đổi sang §float§ thành 3.0.
? Cho biết kết quả trên màn hình:
<<<c
int a = 7, b = 2;
printf("%.1f %.1f", (float)a / b, (float)(a / b));
>>>
= 3.5 3.0
- 3.5 3.5
- 3.0 3.0
- 3.0 3.5
! Vế đầu ép §a§ thành §float§ trước nên chia thực. Vế sau chia nguyên xong rồi mới ép kiểu.
? Cho biết kết quả trên màn hình:
<<<c
char c = 'A';
c = c + 3;
printf("%c %d", c, c);
>>>
= D 68
- D 65
- A3 68
- 68 D
! §'A'§ là 65, cộng 3 được 68, là mã của §'D'§. Cùng một giá trị, §%c§ in ký tự còn §%d§ in số.
? Giá trị của §sizeof("Ha Noi")§ là bao nhiêu?
= 7
- 6
- 5
- 8
! Có 6 ký tự (tính cả dấu cách) cộng với ký tự kết thúc §'\0'§ là 7 byte.
? Cho biết kết quả trên màn hình:
<<<c
int x = 012 + 0x12;
printf("%d", x);
>>>
= 28
- 24
- 30
- 36
! §012§ là hệ 8, bằng 10. §0x12§ là hệ 16, bằng 18. Tổng là 28.
? Dòng nhập dữ liệu nào đúng với §int n; char s[30];§ ?
= scanf("%d %s", &n, s);
- scanf("%d %s", n, s);
- scanf("%d %s", n, &s[30]);
- scanf("%d, &n", s);
! Biến thường phải truyền địa chỉ §&n§. Tên mảng §s§ tự nó đã là địa chỉ phần tử đầu.
? Cho biết kết quả trên màn hình (dấu gạch đứng để thấy khoảng trắng):
<<<c
printf("|%05d|%-4d|%.2f|", 42, 7, 3.14159);
>>>
= |00042|7   |3.14|
- |   42|   7|3.14|
- |00042|   7|3.14159|
- |42000|7   |3.14|
! §%05d§ điền số 0 cho đủ 5 cột. §%-4d§ căn trái trong 4 cột. §%.2f§ lấy 2 chữ số thập phân.
? Tên biến nào **không** hợp lệ trong C?
= 2diem
- _diem
- diem2
- Diem_2
! Tên biến không được bắt đầu bằng chữ số.
`);

L(String.raw`
@lesson toan-tu | Toán tử, biểu thức và thứ tự ưu tiên | Nền tảng C | Slide 1.5 – 1.6
@lead Đề thi rất thích hỏi §a++§, §++a§ và các biểu thức gán lồng nhau. Mấu chốt là phân biệt giá trị của biểu thức và giá trị của biến sau biểu thức.
@basic
### Nhóm toán tử
| Nhóm | Toán tử | Ghi nhớ
| Số học | §+ - * / %§ | §%§ chỉ dùng cho số nguyên
| So sánh | §== != < > <= >=§ | trả về 1 hoặc 0
| Logic | §! && ||§ | khác 0 là đúng
| Gán | §= += -= *= /= %=§ | kết hợp từ phải sang trái
| Tăng giảm | §++ --§ | đứng trước khác đứng sau
| Điều kiện | §dk ? a : b§ | chỉ tính một trong hai vế
### Tăng trước và tăng sau
- §++a§: tăng §a§ trước, biểu thức mang **giá trị mới**.
- §a++§: biểu thức mang **giá trị cũ**, rồi §a§ mới tăng.
<<<c
int a = 5, b, c;
b = a++;   // b = 5, a = 6
c = ++a;   // a = 7, c = 7
printf("%d %d %d", a, b, c);
>>>
>> 7 5 7
### Phép gán cũng là biểu thức
§a = b = c = 1§ chạy từ phải sang trái. §y = 2 + (x = 5)§ gán 5 cho §x§ rồi §y§ bằng 7. §a *= b + 1§ nghĩa là §a = a * (b + 1)§, vế phải luôn được tính trọn vẹn trước.
@must
- Thứ tự cần thuộc: §()§ → §++ -- !§ (một ngôi) → §* / %§ → §+ -§ → §<< >>§ → §< <= > >=§ → §== !=§ → §&§ → §^§ → §|§ → §&&§ → §||§ → §?:§ → §=§ → dấu phẩy.
- §=§ là gán, §==§ là so sánh. §if (a = 0)§ luôn sai vì biểu thức có giá trị 0; §if (a = 5)§ luôn đúng.
- **Ngắn mạch**: §A && B§ không tính B nếu A sai; §A || B§ không tính B nếu A đúng. Nếu B có §++§ thì biến có thể không tăng.
- §1 < x < 5§ không kiểm tra khoảng! Máy tính §(1 < x)§ được 0 hoặc 1, rồi so với 5 nên luôn đúng. Phải viết §x > 1 && x < 5§.
- Dấu của §%§ theo số bị chia: §-7 % 3§ là −1, §7 % -3§ là 1.
@@trace Theo dõi a++ và ++a từng bước
<<<c
int main() {
    int a = 3, b, c;
    b = a++ * 2;
    c = ++a * 2;
    a += b;
    printf("%d %d %d", a, b, c);
}
>>>
2 | main: a=3; b=??; c=?? | b và c chưa có giá trị, trong ô nhớ là giá trị rác.
3 | main: a=4; b=6; c=?? | a++ đưa giá trị cũ là 3 vào phép nhân nên b = 6. Sau đó a thành 4.
4 | main: a=5; b=6; c=10 | ++a tăng a lên 5 trước, rồi mới nhân 2 nên c = 10.
5 | main: a=11; b=6; c=10 | a += b là a = 5 + 6.
6 | = | In ra màn hình. | 11 6 10
@@end
@adv
### Toán tử dấu phẩy
§k = (j = i, i * 2)§ tính vế trái trước, bỏ kết quả, rồi lấy giá trị vế phải. Nếu không có ngoặc, §k = j, 5;§ sẽ gán §j§ cho §k§ vì §=§ ưu tiên cao hơn dấu phẩy.
### Hành vi không xác định
Sửa một biến hai lần trong cùng một biểu thức, như §i = i++ + ++i§ hoặc §printf("%d %d", i++, i++)§, không có kết quả chắc chắn. Mỗi trình biên dịch có thể cho một số khác. Nếu gặp trong đề, hãy tìm phương án "không xác định".
### Toán tử ba ngôi lồng nhau
§a ? b : c ? d : e§ được hiểu là §a ? b : (c ? d : e)§. Đề 20241 có câu gán §a = (num > 10 ? (num <= 39 ? 24 : 14) : 5)§ rồi đưa vào §switch§.
@quiz
? (Đề 20241, câu 17) Cho biết kết quả trên màn hình:
<<<
int a, b; a = 3; b = (++a) * 2;
cout << a << " " << b << endl;
>>>
= 4 8
- 4 6
- 3 6
- 3 8
! §++a§ tăng a lên 4 trước rồi mới nhân, nên b = 8.
? (Đề 20241, câu 37) Cho biết kết quả trên màn hình:
<<<
int a = 5, b = 10;
a += b; b = a - b; a -= b;
cout << a << ' ' << b << endl;
>>>
= 10 5
- 5 10
- 5 5
- 10 10
! a = 15, rồi b = 15 − 10 = 5, rồi a = 15 − 5 = 10. Đây là cách hoán vị không cần biến tạm.
? Cho biết kết quả trên màn hình:
<<<c
int a = 0, b = 5;
if (a++ && b++) printf("X");
printf("%d %d", a, b);
>>>
= 1 5
- 1 6
- X1 6
- 0 5
! §a++§ có giá trị 0 (sai) nên §b++§ không được tính. Nhưng §a§ vẫn tăng lên 1.
? Cho biết kết quả trên màn hình:
<<<c
int x = 10;
printf("%d", 1 < x < 5);
>>>
= 1
- 0
- 10
- Báo lỗi
! §1 < 10§ cho 1, rồi §1 < 5§ cho 1. Biểu thức này không kiểm tra x nằm trong khoảng.
? Cho biết kết quả trên màn hình:
<<<c
int x = 5 + 7 % 2 * 3;
printf("%d", x);
>>>
= 8
- 0
- 6
- 36
! §%§ và §*§ cùng mức, tính từ trái sang: 7 % 2 = 1, nhân 3 là 3, cộng 5 là 8.
? Cho biết kết quả trên màn hình:
<<<c
int a = 4;
if (a = 0) printf("A");
else printf("B");
printf("%d", a);
>>>
= B0
- A4
- B4
- A0
! §a = 0§ là phép gán, có giá trị 0 nên điều kiện sai, và §a§ đã đổi thành 0.
? Cho biết kết quả trên màn hình:
<<<c
int i = 2, j, k;
k = (j = i, i * 2);
printf("%d %d %d", i, j, k);
>>>
= 2 2 4
- 2 4 4
- 4 2 4
- 2 2 2
! Dấu phẩy tính §j = i§ trước, rồi giá trị cả cụm là §i * 2§ = 4.
? Cho biết kết quả trên màn hình:
<<<c
printf("%d %d", -7 / 2, -7 % 2);
>>>
= -3 -1
- -4 1
- -3 1
- -4 -1
! Chia nguyên cắt về phía 0 nên −7/2 = −3. Phần dư theo dấu số bị chia: −7 − (−3·2) = −1.
`);

L(String.raw`
@lesson bit | Toán tử trên bit | Nền tảng C | Slide 1.6 (Bit operators), Chapter 5 opt
@lead Đề 20241 có ít nhất ba câu về bit. Chỉ cần đổi sang nhị phân cẩn thận là lấy trọn điểm.
@basic
### Sáu toán tử
| Toán tử | Tên | Quy tắc từng cặp bit
| §a & b§ | AND | 1 khi cả hai là 1
| §a|b§ | OR | 1 khi có ít nhất một bit là 1
| §a ^ b§ | XOR | 1 khi hai bit khác nhau
| §~a§ | NOT | đảo mọi bit
| §a << n§ | dịch trái | thêm n số 0 bên phải, tương đương nhân 2ⁿ
| §a >> n§ | dịch phải | bỏ n bit cuối, tương đương chia 2ⁿ lấy phần nguyên
Các toán tử này chỉ dùng cho kiểu nguyên.
### Đổi nhanh hệ 16 sang nhị phân
Mỗi chữ số hệ 16 ứng với đúng 4 bit: §0x2C§ là §0010 1100§, tức 32 + 8 + 4 = 44.
@@bits
@must
- Đừng nhầm §&§ với §&&§, §|§ với §||§: §6 & 1§ là 0 nhưng §6 && 1§ là 1.
- §a >> n§ với a không âm là chia cho 2ⁿ và bỏ phần lẻ: §200 >> 4§ là 12.
- §~a§ luôn bằng §-a - 1§: §~5§ là −6.
- Ưu tiên của §& ^ |§ **thấp hơn** §==§. Phải viết §(a & 1) == 0§, có ngoặc.
- §<<§ trong §cout << a << 2§ là toán tử xuất, không phải dịch bit. Muốn dịch phải có ngoặc: §cout << (a << 2)§.
| Việc cần làm | Biểu thức
| Kiểm tra bit thứ n | §a & (1 << n)§
| Bật bit thứ n | §a |= (1 << n)§
| Tắt bit thứ n | §a &= ~(1 << n)§
| Đảo bit thứ n | §a ^= (1 << n)§
| Kiểm tra số lẻ | §a & 1§
@adv
### Vài mẹo hay gặp
- XOR hai lần cùng một số thì trở về ban đầu: §(a ^ b) ^ b§ là §a§. Vì vậy hoán vị được bằng ba phép XOR.
- §x & (x - 1)§ xóa bit 1 thấp nhất. Nếu kết quả là 0 (và x khác 0) thì x là lũy thừa của 2.
<<<c
int x = 44, dem = 0;
while (x) { x = x & (x - 1); dem++; }
printf("%d", dem);   // so bit 1 cua 0010 1100
>>>
>> 3
### Dịch phải số âm
Với số có dấu âm, đa số trình biên dịch chèn bit dấu vào bên trái (dịch số học), nên §-8 >> 1§ là −4. Với §unsigned§ luôn chèn số 0. Dịch quá số bit của kiểu, như §1 << 32§ với §int§, là hành vi không xác định.
@quiz
? (Đề 20241, câu 12) Cho biết kết quả:
<<<
int main() { int a = 16;
  cout << ((a >> 3) | 3); }
>>>
= 3
- 1
- 16
- 2
! 16 >> 3 = 2 = §10§. OR với 3 = §11§ được §11§ = 3.
? (Đề 20241, câu 40) Cho biết kết quả:
<<<
int main() { int a = 0x11;
  cout << (a | 2); }
>>>
= 19
- 0
- 11
- 2
! 0x11 = §0001 0001§ = 17. OR với §0000 0010§ được §0001 0011§ = 19.
? (Đề 20241, câu 11) Cho biết kết quả:
<<<c
int k = 64;
printf("%d \n", k >> 3);
>>>
= 8
- 16
- 32
- 4
! 64 chia 2³ = 8.
? Cho biết kết quả trên màn hình:
<<<c
int a = 12, b = 10;
printf("%d %d %d", a & b, a | b, a ^ b);
>>>
= 8 14 6
- 8 6 14
- 1 1 0
- 10 12 2
! 12 = §1100§, 10 = §1010§. AND §1000§ = 8, OR §1110§ = 14, XOR §0110§ = 6.
? Cho biết kết quả trên màn hình:
<<<c
int a = 5;
printf("%d %d", ~a, !a);
>>>
= -6 0
- -5 0
- 2 0
- -6 1
! §~a§ = −a − 1 = −6. §!a§ là phủ định logic: a khác 0 nên bằng 0.
? Biểu thức nào **tắt** bit thứ 3 của §a§ và giữ nguyên các bit khác?
= a &= ~(1 << 3);
- a |= (1 << 3);
- a ^= (1 << 3);
- a &= (1 << 3);
! §~(1 << 3)§ có mọi bit là 1 trừ bit 3. AND với nó thì chỉ bit 3 bị xóa. XOR chỉ đảo, nên nếu bit đang là 0 sẽ thành 1.
? Cho biết kết quả trên màn hình:
<<<
int x = 1;
cout << x << 3 << " " << (x << 3);
>>>
= 13 8
- 8 8
- 13 13
- 8 13
! Không có ngoặc, §<<§ là toán tử xuất nên in 1 rồi in 3. Có ngoặc thì dịch bit: 1·2³ = 8.
? Cho biết kết quả trên màn hình:
<<<c
int a = 6, b = 9;
a ^= b; b ^= a; a ^= b;
printf("%d %d", a, b);
>>>
= 9 6
- 6 9
- 15 15
- 0 9
! Ba phép XOR liên tiếp hoán vị hai biến. a = 15, b = 9 ^ 15 = 6, a = 15 ^ 6 = 9.
`);

L(String.raw`
@lesson dieu-khien | Rẽ nhánh và vòng lặp | Nền tảng C | Slide 1.7
@lead §if§, §switch§, §for§, §while§. Hai bẫy lớn nhất là quên §break§ trong §switch§ và đếm sai số lần lặp.
@basic
### if và else
§else§ luôn đi với §if§ gần nhất chưa có §else§. Nếu thân có nhiều lệnh thì phải bọc trong §{ }§, vì §if§ chỉ điều khiển đúng một câu lệnh hoặc một khối.
### switch
Biểu thức trong §switch§ phải có kiểu nguyên (kể cả §char§, §enum§), và mỗi §case§ là một hằng số. Chương trình nhảy tới §case§ khớp rồi **chạy xuống tiếp** cho đến khi gặp §break§.
### Ba loại vòng lặp
| Vòng lặp | Kiểm tra điều kiện | Số lần chạy ít nhất
| §while (dk) lenh;§ | trước mỗi lần | 0
| §do lenh; while (dk);§ | sau mỗi lần | 1
| §for (A; B; C) lenh;§ | trước mỗi lần | 0
§for (A; B; C) D;§ tương đương với:
<<<cx
A;
while (B) { D; C; }
>>>
### break và continue
§break§ thoát khỏi vòng lặp hoặc §switch§ **trong cùng**. §continue§ bỏ phần còn lại của lần lặp hiện tại; với §for§ thì phần C vẫn được thực hiện.
@must
- Thiếu §break§ thì chạy lọt sang §case§ kế tiếp, không cần khớp nữa.
- §default§ có thể đứng ở bất cứ đâu, chỉ được chọn khi không §case§ nào khớp.
- Dấu §;§ ngay sau §for(...)§ hay §while(...)§ là thân rỗng: §for (i = 0; i < 5; i++);§ chạy xong i = 5.
- §for (i = a; i < b; i++)§ lặp b − a lần; dùng §<=§ thì thêm một lần.
- Sau vòng lặp, biến đếm mang giá trị đầu tiên làm điều kiện **sai**.
- §while (x)§ nghĩa là "chừng nào x còn khác 0".
@@trace switch không có break (dựa trên câu 25 đề 20241)
<<<
int main() {
    int T = 14;
    switch (T * T % 2) {
        case 0: T = 10;
        case 1: T = 100; break;
        case 2: T = 1000; break;
    }
    cout << T;
}
>>>
2 | main: T=14 | Khởi tạo T.
3 | = | T * T % 2 tính từ trái sang: 196 % 2 = 0. Nhảy tới case 0.
4 | main: T=10 | Gán T = 10. Không có break nên chạy lọt xuống.
5 | main: T=100 | Vào case 1 mà không so sánh lại. Gán T = 100 rồi gặp break.
8 | = | Ra khỏi switch, in T. | 100
@@end
@@trace Vòng lặp đổi số sang nhị phân
<<<c
int main() {
    char s[] = "00000";
    int x = 13, i = 5;
    while (x) {
        s[--i] = (x % 2) + '0';
        x /= 2;
    }
    printf("%s", s);
}
>>>
3 | main: s=[0,0,0,0,0,\0]; x=13; i=5 | Mảng s có 6 ô, ô cuối là ký tự kết thúc.
5 | main: s=[0,0,0,0,1,\0]; x=13; i=4 | 13 lẻ nên ghi '1' vào s[4]. --i giảm trước rồi mới dùng.
6 | main: s=[0,0,0,0,1,\0]; x=6; i=4 | 13 / 2 = 6.
5 | main: s=[0,0,0,0,1,\0]; x=6; i=3 | 6 chẵn, ghi '0' vào s[3].
6 | main: s=[0,0,0,0,1,\0]; x=3; i=3 | 6 / 2 = 3.
5 | main: s=[0,0,1,0,1,\0]; x=3; i=2 | 3 lẻ, ghi '1' vào s[2].
6 | main: s=[0,0,1,0,1,\0]; x=1; i=2 | 3 / 2 = 1.
5 | main: s=[0,1,1,0,1,\0]; x=1; i=1 | 1 lẻ, ghi '1' vào s[1].
6 | main: s=[0,1,1,0,1,\0]; x=0; i=1 | 1 / 2 = 0, vòng lặp dừng.
8 | = | In chuỗi, chính là 13 trong hệ nhị phân. | 01101
@@end
@adv
### Vòng lặp lồng nhau
Nếu vòng trong phụ thuộc vòng ngoài, §for i = 0..n-1, for j = 0..i§, thì số lần chạy là 1 + 2 + … + n = n(n+1)/2.
### Dấu phẩy trong for
§for (i = 0, j = 9; i < j; i++, j--)§ dùng hai biến đếm. Phần nào của §for§ cũng có thể bỏ trống; §for (;;)§ là lặp vô hạn.
### goto và khai báo trong case
§goto§ nhảy tới nhãn trong cùng một hàm, có ích khi thoát nhiều vòng lặp lồng nhau. Trong C++, khai báo biến có khởi tạo trong một §case§ mà không có §{ }§ sẽ gây lỗi "jump to case label".
@quiz
? (Đề 20241, câu 38) Cho biết kết quả:
<<<
int a = 128, count = 0;
while (a) { a /= 2; ++count; }
cout << count << endl;
>>>
= 8
- 7
- Vô cùng
- 6
! 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1 → 0. Có 8 phép chia mới tới 0.
? (Đề 20241, câu 21) Cho biết kết quả:
<<<
int a = 128, n = 4;
for (int i = 0; i < n; i++, a /= 2) { }
cout << a << endl;
>>>
= 8
- 16
- 4
- 63
! Lặp 4 lần, mỗi lần chia 2: 64, 32, 16, 8.
? (Đề 20241, câu 8) Cho biết kết quả:
<<<c
int a, num = 20;
a = (num > 10 ? (num <= 39 ? 24 : 14) : 5);
switch (a) { case 14: printf("First"); break;
  case 5: printf("Second"); break;
  case 24: printf("Third"); break;
  default: printf("Hello"); }
>>>
= Third
- First
- Second
- Hello
! 20 > 10 đúng, 20 <= 39 đúng nên a = 24.
? Cho biết kết quả trên màn hình:
<<<c
int i;
for (i = 0; i < 5; i++);
printf("%d", i);
>>>
= 5
- 01234
- 4
- 0
! Dấu chấm phẩy làm thân vòng lặp rỗng. Lệnh §printf§ chỉ chạy một lần, sau khi i đạt 5.
? Cho biết kết quả trên màn hình:
<<<c
int i = 10;
do { printf("%d ", i); i++; } while (i < 5);
printf("%d", i);
>>>
= 10 11
- 11
- 10
- Không in gì
! §do…while§ chạy thân ít nhất một lần, rồi mới kiểm tra điều kiện.
? Cho biết kết quả trên màn hình:
<<<c
int s = 0;
for (int i = 1; i <= 10; i++) {
  if (i % 3 == 0) continue;
  if (i > 7) break;
  s += i;
}
printf("%d", s);
>>>
= 19
- 28
- 27
- 55
! Cộng 1 + 2 + 4 + 5 + 7 = 19. Bỏ 3 và 6 vì §continue§, dừng ở 8 vì §break§.
? Cho biết kết quả trên màn hình:
<<<c
char g = 'B';
switch (g) {
  default: printf("D");
  case 'A': printf("A"); break;
  case 'C': printf("C");
}
>>>
= DA
- D
- DAC
- Không in gì
! Không §case§ nào khớp nên vào §default§. Không có §break§ nên chạy lọt xuống §case 'A'§.
? (Đề 20241, câu 35) Đoạn mã nào tính tổng các số nguyên dương **chẵn nhỏ hơn 100**?
= S=0; for(int i=0; i<100; i+=2) S+=i;
- S=0; for(int i=1; i<=100; i+=2) S+=i;
- S=0; for(int i=0; i<=100; i+=2) S+=i;
- S=0; for(int i=1; i<100; i+=2) S+=i;
! Bắt đầu từ 0 và bước 2 thì i luôn chẵn; cộng 0 không đổi tổng. Dùng §<=§ sẽ cộng nhầm cả 100.
`);

L(String.raw`
@lesson mang | Mảng một chiều và nhiều chiều | Nền tảng C | Slide 2.1.1 – 2.1.2
@lead Mảng là dãy phần tử cùng kiểu nằm sát nhau trong bộ nhớ, đánh số từ 0. Mảng hai chiều thực ra cũng là một dãy, xếp theo từng hàng.
@basic
### Khai báo và khởi tạo
<<<cx
int a[5];                 // 5 phần tử, giá trị rác
int b[5] = {1, 2};        // 1 2 0 0 0: phần thiếu được gán 0
int c[] = {4, 5, 6};      // trình biên dịch tự đếm: 3 phần tử
int d[5] = {0};           // tất cả bằng 0
>>>
Truy cập bằng §a[i]§ với i từ 0 đến n − 1. C **không kiểm tra** chỉ số vượt biên.
### Mảng hai chiều
§int m[3][4]§ là 3 hàng, 4 cột. Trong bộ nhớ, hàng 0 nằm trước, rồi hàng 1, hàng 2.
@@row
@must
- §sizeof(a) / sizeof(a[0])§ cho số phần tử, **chỉ đúng** ở nơi khai báo mảng, không đúng trong hàm nhận mảng làm tham số.
- Khởi tạo thiếu thì phần còn lại bằng 0. Không khởi tạo gì (biến cục bộ) thì là giá trị rác.
- Mảng hai chiều được bỏ trống số hàng nhưng **không được bỏ số cột**: §int a[][3]§ đúng, §int a[2][]§ sai.
- §int a[][3] = {1,2,3,4,5}§ thành 2 hàng: §{1,2,3}§ và §{4,5,0}§.
- Có ngoặc trong thì mỗi cặp ngoặc là một hàng: §{{1,2},{3,4,5}}§ cho hàng 0 là §1 2 0§.
- Không gán được cả mảng: §a = b§ là lỗi biên dịch. Phải chép từng phần tử.
- Biểu thức lồng như §A[A[1] + A[5]]§: tính trong ra ngoài.
@@trace Đếm và chỉ số lồng nhau
<<<c
int main() {
    int a[] = {3, 1, 4, 1, 5};
    int k = a[a[1]];
    a[2] = a[0]++;
    a[k]--;
    printf("%d %d %d", a[0], a[1], a[2]);
}
>>>
2 | main: a=[3,1,4,1,5]; k=?? | Mảng có 5 phần tử, chỉ số từ 0 đến 4.
3 | main: a=[3,1,4,1,5]; k=1 | a[1] = 1, nên a[a[1]] là a[1] = 1.
4 | main: a=[4,1,3,1,5]; k=1 | a[0]++ trả về giá trị cũ 3 để gán cho a[2], rồi a[0] thành 4.
5 | main: a=[4,0,3,1,5]; k=1 | a[k] là a[1], giảm còn 0.
6 | = | In ba phần tử đầu. | 4 0 3
@@end
@adv
### Công thức địa chỉ
Với §T m[M][N]§, phần tử §m[i][j]§ nằm ở địa chỉ đầu cộng §(i * N + j) * sizeof(T)§. Công thức cần N mà không cần M, đó là lý do số cột bắt buộc phải có.
### Tên mảng và địa chỉ
§a§, §&a[0]§ và §&a§ cùng một giá trị địa chỉ nhưng khác kiểu. §a + 1§ nhảy một phần tử, còn §&a + 1§ nhảy qua **cả mảng**.
### Mảng const và typedef
§const int a[] = {1,2,3};§ cấm sửa mọi phần tử. §typedef int Vec3[3];§ tạo tên kiểu mới, sau đó §Vec3 v;§ tương đương §int v[3];§.
@quiz
? (Đề 20241, câu 2) Cho §int A[] = {1, 2, 3, 4, 3, 2, 1};§ Giá trị của §A[A[1] + A[5]]§ là:
= 3
- 1
- 2
- 4
! A[1] = 2, A[5] = 2, nên cần A[4] = 3.
? (Đề 20241, câu 7) Cho biết kết quả:
<<<c
int a[] = {12, 4, 5, 3, 9, 6, 7, 8, 0, 10};
int n = sizeof(a)/sizeof(int);
int k = ++a[4]; printf("%d, %d", k, n);
>>>
= 10, 10
- 4, 10
- 9, 10
- 10, 9
! a[4] = 9, tăng trước thành 10. Mảng có 10 phần tử.
? (Đề 20241, câu 9) Cho §int table[5][5] = {{1, 8}, {2, 4, 6}, {5}};§ Phần tử ở vị trí (3, 4) bằng:
= 0
- 5
- 4
- 8
! Hàng 3 không được khởi tạo tường minh nên toàn số 0.
? (Đề 20241, câu 27) Cho biết kết quả:
<<<
const int n = 4;
int A[] = {22, 44, 55, 33, 66};
for (int i = 0; i < n; i++) { if (A[i] % 2 == 0) { cout << i; } }
>>>
= 01
- 014
- 0
- 23
! n = 4 nên chỉ xét chỉ số 0 đến 3. Số chẵn là 22 và 44, in ra **chỉ số** 0 và 1. Phần tử 66 không được xét.
? Cho biết kết quả trên màn hình:
<<<c
int a[][3] = {1, 2, 3, 4, 5};
printf("%d %d", (int)(sizeof(a) / sizeof(a[0])), a[1][2]);
>>>
= 2 0
- 5 0
- 2 5
- 1 3
! 5 giá trị xếp vào hàng 3 cột cần 2 hàng. a[1][2] không có giá trị nên bằng 0.
? Khai báo nào **sai**?
= int a[3][];
- int a[][3] = {{1}, {2}};
- int a[2][3] = {0};
- int a[] = {1, 2, 3};
! Không được bỏ trống số cột, vì trình biên dịch cần nó để tính địa chỉ.
? Cho biết kết quả trên màn hình:
<<<c
int a[5] = {1, 2, 3, 4, 5};
for (int i = 1; i < 5; i++) a[i] += a[i - 1];
printf("%d %d", a[2], a[4]);
>>>
= 6 15
- 5 9
- 6 9
- 3 5
! Đây là mảng cộng dồn: 1, 3, 6, 10, 15. Giá trị a[i − 1] đã được cập nhật trước khi dùng.
? Cho §double m[4][6];§ Phần tử §m[2][3]§ cách đầu mảng bao nhiêu byte (§double§ 8 byte)?
= 120
- 88
- 112
- 48
! (2·6 + 3)·8 = 15·8 = 120.
`);

L(String.raw`
@lesson chuoi | Chuỗi ký tự trong C | Nền tảng C | Slide 2.1.3
@lead Chuỗi C chỉ là mảng §char§ kết thúc bằng §'\0'§. Mọi hàm xử lý chuỗi đều chạy cho tới khi gặp ký tự này.
@basic
### Khai báo
<<<cx
char s1[10] = "Tung";                  // 4 ký tự + '\0', còn lại là 0
char s2[]   = "Tung";                  // đúng 5 byte
char s3[5]  = {'T','u','n','g','\0'};
const char *p = "Tung";                // con trỏ tới chuỗi hằng
>>>
### Nhập chuỗi
- §scanf("%s", s)§ dừng ở khoảng trắng đầu tiên.
- §scanf("%[^\n]", s)§ đọc cả dòng, kể cả dấu cách.
- §fgets(s, sizeof(s), stdin)§ đọc an toàn vì có giới hạn độ dài. §gets§ không có giới hạn và đã bị bỏ khỏi chuẩn C11.
### Thư viện string.h
| Hàm | Công dụng | Lưu ý
| §strlen(s)§ | số ký tự | không tính §'\0'§
| §strcpy(d, s)§ | chép s vào d | d phải đủ chỗ
| §strcat(d, s)§ | nối s vào sau d | d phải đủ chỗ cho cả hai
| §strcmp(a, b)§ | so sánh theo từ điển | bằng nhau trả về **0**
| §strstr(a, b)§ | tìm b trong a | không thấy trả về §NULL§
@@cstr
@must
- §strlen("Tung")§ là 4, §sizeof("Tung")§ là 5.
- §s = "abc"§ với §s§ là mảng là **lỗi biên dịch**. Phải dùng §strcpy(s, "abc")§.
- So sánh §s1 == s2§ là so sánh địa chỉ, không phải nội dung. Dùng §strcmp(s1, s2) == 0§.
- Gán §s[i] = '\0'§ là cắt chuỗi tại vị trí i.
- Đổi hoa sang thường: cộng §'a' - 'A'§ (tức 32). Đổi ký tự số sang số: §c - '0'§.
- §char s[4] = "Tung"§ không còn chỗ cho §'\0'§; C++ báo lỗi ngay.
@@trace Cắt chuỗi bằng '\0' (dựa trên câu 39 đề 20241)
<<<
int main() {
    char s[] = "BK HN";
    char *p = s;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] == ' ') { s[i] = '\0'; break; }
    cout << p << endl;
    cout << p + 3;
}
>>>
2 | main: s=[B,K,␣,H,N,\0] | Chuỗi 5 ký tự, mảng 6 byte.
3 | main: s=[B,K,␣,H,N,\0]; p=->s[0] | p trỏ tới ký tự đầu.
5 | main: s=[B,K,\0,H,N,\0]; p=->s[0] | Gặp dấu cách ở vị trí 2, thay bằng ký tự kết thúc rồi thoát vòng lặp.
6 | = | cout in từ p cho tới '\0' đầu tiên nên chỉ thấy BK. | BK\n
7 | = | Phần sau vẫn còn nguyên trong bộ nhớ: in từ vị trí 3 được HN. | HN
@@end
@adv
### Mảng ký tự khác con trỏ tới chuỗi hằng
§char a[] = "abc"§ chép chuỗi vào vùng nhớ của riêng §a§ nên sửa được. §const char *p = "abc"§ trỏ vào vùng chỉ đọc; cố sửa §p[0]§ sẽ làm chương trình lỗi khi chạy.
### Tự viết hàm chuỗi
<<<t
void copy(char *d, const char *s) {
    while ((*d++ = *s++) != '\0');   // chép cả '\0' rồi dừng
}
int dodai(const char *s) {
    const char *p = s;
    while (*p) p++;
    return p - s;                    // hiệu hai con trỏ
}
>>>
### Nhiều chuỗi
§char ds[3][20]§ là 3 chuỗi, mỗi chuỗi có sẵn 20 byte, sửa được. §const char *ds[3]§ chỉ là 3 con trỏ tới chuỗi hằng.
@quiz
? (Đề 20241, câu 20) Cho biết kết quả:
<<<
int countCharacters(const char str[]) { int count = 0; while (str[count] != '\0') { count++; } return count; }
int main() { char input[] = "Chao 2025!";
  cout << countCharacters(input) << endl; return 0; }
>>>
= 10
- 4
- 5
- 9
! Hàm này chính là §strlen§. "Chao" 4, dấu cách 1, "2025" 4, "!" 1, tổng là 10.
? (Đề 20241, câu 39) Cho biết kết quả:
<<<
char s[] = "DHBK Hanoi"; char* p = s;
for (int i = 0; s[i] != '\0'; i++) { if (s[i] == ' ') { s[i] = '\0'; p = s; break; } }
cout << p << endl;
>>>
= DHBK
- Hanoi
- DHBK HANOI
- DHBK hanoi
! Dấu cách bị thay bằng §'\0'§ nên khi in chỉ còn phần trước nó.
? (Đề 20241, câu 32) Cho biết kết quả:
<<<
char s[] = "Lap Trinh"; int i = 0;
while (s[i] != '\0') { if (s[i] >= 'A' && s[i] <= 'Z') { s[i] = s[i] + ('a' - 'A'); } i++; }
cout << s;
>>>
= lap trinh
- LapTrinh
- Lap trinh
- LAP TRINH
! Mọi chữ hoa được cộng 32 để thành chữ thường. Dấu cách và chữ thường giữ nguyên.
? Cho biết kết quả trên màn hình:
<<<c
char s[20] = "Tung";
printf("%d %d", (int)strlen(s), (int)sizeof(s));
>>>
= 4 20
- 5 20
- 4 5
- 20 20
! §strlen§ đếm tới §'\0'§ được 4. §sizeof§ là cỡ cả mảng, 20 byte.
? Cho biết kết quả trên màn hình:
<<<c
char a[10] = "abc", b[] = "abc";
if (a == b) printf("bang");
else printf("khac");
printf(" %d", strcmp(a, b));
>>>
= khac 0
- bang 0
- khac 1
- bang 1
! §a == b§ so sánh hai địa chỉ khác nhau. §strcmp§ so nội dung, bằng nhau thì trả về 0.
? Với §char ten[10];§ lệnh nào **sai**?
= ten = "bob";
- strcpy(ten, "bob");
- ten[0] = 'b';
- scanf("%s", ten);
! Tên mảng không thể đứng bên trái phép gán.
? Cho biết kết quả trên màn hình:
<<<c
char s[10] = "ABCDE";
s[3] = 0;
strcat(s, "xy");
printf("%s", s);
>>>
= ABCxy
- ABCDExy
- ABC0xy
- ABC
! §s[3] = 0§ chính là gán §'\0'§, chuỗi còn "ABC". §strcat§ nối vào đúng chỗ đó.
? Cho biết kết quả trên màn hình:
<<<c
const char *p = "HANOI";
printf("%c %s", *(p + 1), p + 3);
>>>
= A OI
- A NOI
- B OI
- H OI
! §*(p + 1)§ là ký tự chỉ số 1. §p + 3§ trỏ vào 'O', §%s§ in từ đó đến hết.
`);
