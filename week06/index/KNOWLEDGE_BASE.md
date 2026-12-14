# HỆ THỐNG TRI THỨC VÀ CẨM NANG ÔN TẬP TOÀN DIỆN: REACTJS (PART 2)
> **Nguồn tài liệu gốc:** Giáo trình *Phát triển ứng dụng web — ReactJS (part 2)* (Week 06 — 46 slides)  
> **Phương pháp luận tích hợp 10 kỹ năng chuyên sâu:**
> - `examprep-ai`: Khung phân tầng độ khó (Easy → Medium → Hard), dự đoán đề thi, bảng tính xác suất ra đề và ma trận ôn tập cấp tốc.
> - `explain-like-socrates`: Đối thoại gợi mở, thí nghiệm tư duy và phép ẩn dụ duy nhất giúp thẩm thấu bản chất vấn đề.
> - `frontend-api-integration-patterns`: Chuẩn mực tích hợp API bất đồng bộ, xử lý Race condition với `AbortController`, chuẩn hóa lỗi `ApiError`, debounce và retry backoff.
> - `learn`: Thiết kế lộ trình học tập thích ứng, nguyên tắc "Ví dụ cụ thể trước trừu tượng", kiểm tra truy hồi (retrieval check) và phản hồi tức thì.
> - `lesson-generator`: Cấu trúc 8 bài học chuẩn hóa với mục tiêu, nội dung cốt lõi, flashcard lật thẻ và câu hỏi đánh giá.
> - `react-best-practices`: 45 quy tắc tối ưu hiệu năng từ Vercel (chống waterfall, memoization đúng lúc, tối ưu render).
> - `react-modernization`: Chuyển đổi tư duy từ Class Lifecycle cổ điển sang Functional Component & Hooks, áp dụng tính năng React 18/19.
> - `react-patterns`: Nguyên tắc thiết kế component, State Colocation, Custom Hooks, Single Source of Truth, Composition over Inheritance.
> - `react-ui-patterns`: Quy tắc vàng về trạng thái UI (Loading chỉ khi chưa có dữ liệu, phân cấp thông báo lỗi, chống double-submit).
> - `tutorial-engineer`: Mô hình sư phạm tiến triển (I do → We do → You do), mã nguồn thực thi minh họa rõ ràng, bảng chẩn đoán lỗi.

---

## MỤC LỤC HỆ THỐNG
1. [Bản đồ cấu trúc khóa học & Ma trận truy vết Slide (Traceability Matrix)](#1-bản-đồ-cấu-trúc-khóa-học--ma-trận-truy-vết-slide)
2. [Chi tiết 8 Bài học Chuyên sâu (Core Curriculum)](#2-chi-tiết-8-bài-học-chuyên-sâu)
   - [Bài 1: Sự chuyển dịch mô hình: Class Lifecycle sang Functional Component](#bài-1-sự-chuyển-dịch-mô-hình-class-lifecycle-sang-functional-component-slides-03-09-17-30)
   - [Bài 2: Danh tính Component (Identity), Key và Pipeline Render - Commit](#bài-2-danh-tính-component-identity-key-và-pipeline-render---commit-slides-10-16)
   - [Bài 3: Cơ chế State hiện đại: useState, useReducer và State Colocation](#bài-3-cơ-chế-state-hiện-đại-usestate-usereducer-và-state-colocation-slides-18-23)
   - [Bài 4: Vùng nhớ tham chiếu và Tối ưu hóa: useRef, useMemo, useCallback](#bài-4-vùng-nhớ-tham-chiếu-và-tối-ưu-hóa-useref-usememo-usecallback-slides-24-27)
   - [Bài 5: Triết lý Component thuần khiết (Pure Components) và React.StrictMode](#bài-5-triết-lý-component-thuần-khiết-pure-components-và-reactstrictmode-slides-31-36)
   - [Bài 6: Side Effects và Mô hình đồng bộ hóa với useEffect](#bài-6-side-effects-và-mô-hình-đồng-bộ-hóa-với-useeffect-slides-37-43)
   - [Bài 7: Xử lý Bất đồng bộ trong Production: Race Conditions và UI State Patterns](#bài-7-xử-lý-bất-đồng-bộ-trong-production-race-conditions-và-ui-state-patterns-slides-42-43-46)
   - [Bài 8: Đo đạc DOM với useLayoutEffect và Ứng dụng thực hành ReqRes API](#bài-8-đo-đạc-dom-với-uselayouteffect-và-ứng-dụng-thực-hành-reqres-api-slides-44-46)
3. [ExamPrep AI: Ngân hàng câu hỏi phân tầng & Dự đoán đề thi](#3-examprep-ai-ngân-hàng-câu-hỏi-phân-tầng--dự-đoán-đề-thi)
4. [Bảng chẩn đoán lỗi thường gặp (Troubleshooting Matrix)](#4-bảng-chẩn-đoán-lỗi-thường-gặp-troubleshooting-matrix)

---

## 1. BẢN ĐỒ CẤU TRÚC KHÓA HỌC & MA TRẬN TRUY VẾT SLIDE

| Bài học | Chủ đề trọng tâm | Phạm vi Slide | Kỹ năng bổ trợ chủ đạo | Trọng số thi cử |
|:---:|:---|:---:|:---|:---:|
| **Bài 1** | Sự chuyển dịch từ Class Lifecycle sang Functional Components | Slide 03 – 09, 17, 30 | `react-modernization`, `explain-like-socrates` | 15% |
| **Bài 2** | Component Identity, Reconciliation Diffing, Pipeline Render/Commit & Batching | Slide 10 – 16 | `react-best-practices`, `tutorial-engineer` | 20% |
| **Bài 3** | Cấu trúc State, Snapshot Mental Model, Colocation & useReducer | Slide 18 – 23 | `react-patterns`, `react-best-practices` | 15% |
| **Bài 4** | Mutable Refs, Memoization (useMemo/useCallback) & Concurrency cơ bản | Slide 24 – 27 | `react-best-practices`, `react-patterns` | 15% |
| **Bài 5** | Pure Component, Lỗi Mutation ngoài phạm vi & Cơ chế StrictMode | Slide 31 – 36 | `learn`, `explain-like-socrates` | 10% |
| **Bài 6** | Side Effects, Mental Model đồng bộ hóa & Chu kỳ Cleanup của useEffect | Slide 37 – 43 | `tutorial-engineer`, `react-patterns` | 15% |
| **Bài 7** | Xử lý Race Conditions (AbortController) & Quy chuẩn UI State (Loading/Error) | Slide 42 – 43, 46 | `frontend-api-integration-patterns`, `react-ui-patterns` | 15% |
| **Bài 8** | So sánh useEffect vs useLayoutEffect & Giải bài tập ReqRes API | Slide 44 – 46 | `frontend-api-integration-patterns`, `tutorial-engineer` | 10% |

---

## 2. CHI TIẾT 8 BÀI HỌC CHUYÊN SÂU

### BÀI 1: SỰ CHUYỂN DỊCH MÔ HÌNH: CLASS LIFECYCLE SANG FUNCTIONAL COMPONENT `[Slides 03-09, 17, 30]`

#### 1. Bối cảnh lịch sử & Vấn đề của Class Component `[Slide 04-07]`
- **Mô hình cổ điển (Trước React 16.8):** Phân chia ứng dụng thành:
  - *Class (Stateful / Container Components):* Nắm giữ state, phương thức vòng đời phức tạp (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`).
  - *Function (Stateless / Presentational Components):* Chỉ nhận props và trả về JSX đơn thuần.
- **Những "cơn đau đầu" của Class Component:**
  1. *Phân mảnh logic liên quan (Scattered Logic):* Điển hình là thiết lập bộ đếm thời gian (timer), đăng ký socket hoặc event listener. Việc kích hoạt bắt buộc nằm trong `componentDidMount()`, còn dọn dẹp bắt buộc nằm ở `componentWillUnmount()`. Hai đoạn code phụ thuộc lẫn nhau lại bị xé làm đôi bởi cấu trúc class `[Slide 07]`.
  2. *Cạm bẫy từ khóa `this`:* Cần bind hàm trong `constructor` (`this.handleClick = this.handleClick.bind(this)`) hoặc dùng arrow function, dẫn đến overhead bộ nhớ và lỗi runtime phổ biến `[Slide 17, 30]`.
  3. *Tái sử dụng logic khó khăn:* Buộc phải dùng Higher-Order Components (HOC) hoặc Render Props, gây ra hiện tượng "Wrapper Hell" làm cây component phình to vô nghĩa.

#### 2. Bước ngoặt React 16.8: Thay đổi tư duy từ "Methods" sang "Phases" `[Slide 08]`
- Functional Component không còn là "Stateless". Hooks cho phép component function:
  - Khởi tạo và lưu giữ state qua các lần render.
  - Kích hoạt re-render đồng bộ khi state biến đổi.
  - Tách logic thành các hàm tự do (Custom Hooks) mà không cần thay đổi cấu trúc phân cấp cây component.
- **Bảng đối chiếu tư duy:**
  - *Class Components:* Tư duy dựa trên sự kiện thời điểm — *"Tôi phải làm gì khi component VỪA ĐƯỢC MOUNT (did mount) hay VỪA CẬP NHẬT (did update)?"*
  - *Functional Components & Hooks:* Tư duy dựa trên trạng thái hiển thị — *"Với props và state tại thời điểm này, GIAO DIỆN (UI) NÊN TRÔNG NHƯ THẾ NÀO?"*

#### 3. Đối thoại Socrates: "Vở kịch và Bức ảnh chụp nhanh"
> **Socrates hỏi:** "Này người bạn, khi một diễn viên bước lên sân khấu biểu diễn ba màn kịch, người đó là một sinh mệnh liên tục thay đổi cảm xúc theo thời gian. Nhưng nếu ta chụp ba bức ảnh tĩnh của người đó ở ba màn, mỗi bức ảnh có tự sinh ra hay chết đi không?"  
> **Học trò đáp:** "Không, mỗi bức ảnh là một lát cắt đóng băng của khoảnh khắc đó."  
> **Socrates mỉm cười:** "Chính xác! Class component giống như người diễn viên sống trên sân khấu, cố gắng phản ứng với từng lời nhắc của đạo diễn (`didMount`, `didUpdate`). Còn Functional Component trong React hiện đại chỉ là một hàm chụp ảnh: mỗi lần state thay đổi, React lại bấm máy một lần, chuyển props và state hiện tại thành một bức ảnh JSX mới!" `[Slide 09]`.

---

### BÀI 2: DANH TÍNH COMPONENT (IDENTITY), KEY VÀ PIPELINE RENDER - COMMIT `[Slides 10-16]`

#### 1. State thuộc về Danh tính vị trí (Component Identity), không phải tên hàm `[Slide 10]`
- React quản lý state dựa trên **vị trí của component trong cây giao diện (UI Tree Position)**.
- Ví dụ:
  ```jsx
  <App>
    <Counter /> {/* Vị trí #1 */}
  </App>
  ```
  Nếu qua các lần re-render, React nhận thấy `<Counter />` vẫn nằm nguyên ở vị trí logic đó trong cây, state bên trong nó được bảo toàn hoàn hảo (Render #1: count=0 → Render #2: count=1 → Render #3: count=2).
- **Quy tắc cốt lõi:**
  - *Re-render:* Component function được gọi lại với props/state mới → Giữ nguyên state.
  - *Remount:* Component bị gỡ bỏ khỏi cây rồi chèn lại → Toàn bộ state bị hủy và khởi tạo lại từ đầu.

#### 2. Vai trò của `key` đối với Identity `[Slide 11]`
- `key` không chỉ dùng cho mảng (lists). `key` là định danh tường minh mà ta cấp cho React để quản lý Identity.
- Khi ta viết:
  ```jsx
  <UserProfile key={userId} userId={userId} />
  ```
  Khi `userId` thay đổi từ `101` sang `205`, dù `<UserProfile />` vẫn nằm ở cùng một vị trí trong DOM, React hiểu rằng đây là hai thực thể khác nhau:
  - React tiến hành **Unmount** instance của user 101 (chạy cleanup).
  - Khởi tạo và **Mount** instance hoàn toàn mới cho user 205 (reset toàn bộ state cục bộ như form input, tabs).
- **Anti-pattern cực kỳ nguy hiểm:** Dùng mảng `index` làm key cho danh sách có thể thêm/xóa/sắp xếp. Khi xóa phần tử đầu, các phần tử sau bị dời index, dẫn đến React tái sử dụng sai component identity và giữ lại state cục bộ của item khác!

#### 3. Đường ống 3 giai đoạn: Trigger → Render → Commit `[Slides 12-15]`
```
┌─────────────────┐       ┌────────────────────────┐       ┌────────────────────────┐       ┌───────────────┐
│     TRIGGER     │  ──>  │      RENDER PHASE      │  ──>  │      COMMIT PHASE      │  ──>  │ BROWSER PAINT │
│ State/Props đổi │       │ Tính toán VDOM (Pure)  │       │ Đồng bộ DOM thật (Sync)│       │ Vẽ lên màn hình
└─────────────────┘       └────────────────────────┘       └────────────────────────┘       └───────┬───────┘
                                       │                                │                           │
                                (Có thể hủy/lặp)             (useLayoutEffect chạy ở đây)     (useEffect chạy)
```
- **1. Render Phase (Kết xuất - Tính toán):**
  - React gọi Function Component để lấy cây Virtual DOM mới.
  - Quá trình **Reconciliation (Diffing)** `[Slide 14]`: Đối chiếu VDOM mới với VDOM trước đó để lập danh sách các đột biến (mutations) tối thiểu cần áp dụng lên DOM thật.
  - *Đặc tính sống còn:* Pha này PHẢI TUYỆT ĐỐI THUẦN KHIẾT (Pure), không được phép sinh side effect vì React 18+ (Concurrent Mode) có thể tạm dừng, hủy bỏ hoặc tính toán lại pha này nhiều lần.
- **2. Commit Phase (Ghi dữ liệu):**
  - React áp dụng các thay đổi đã tính toán lên DOM thật một cách đồng bộ (chèn node, sửa thuộc tính, xóa node).
  - Ngay sau khi commit DOM thật nhưng **TRƯỚC KHI** trình duyệt vẽ (paint), `useLayoutEffect` sẽ thực thi.
- **3. Browser Paint & Effect Phase:**
  - Trình duyệt tiến hành Layout & Paint điểm ảnh lên màn hình.
  - Ngay sau khi người dùng đã nhìn thấy màn hình, `useEffect` mới bắt đầu chạy bất đồng bộ để tránh chặn luồng giao diện người dùng `[Slide 15]`.

#### 4. Cơ chế Batching và Cập nhật hàm (Functional Updates) `[Slide 16]`
Xét đoạn mã kinh điển:
```jsx
// Tình huống A: Đọc từ Snapshot
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
```
- *Kết quả:* `count` chỉ tăng thêm 1! Vì trong lần render hiện tại, `count` là một hằng số cố định trong snapshot đóng băng (ví dụ `count = 0`). Cả ba lệnh đều tương đương `setCount(0 + 1)`.
```jsx
// Tình huống B: Cập nhật dựa trên state trước
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
```
- *Kết quả:* `count` tăng đúng 3 lần! Mỗi updater function được đẩy vào một hàng đợi (update queue), hàm sau nhận kết quả trung gian từ hàm trước: `0 -> 1 -> 2 -> 3`.
- **Automatic Batching (React 18):** React tự động gộp tất cả các lệnh gọi `setState` trong cùng một event handler, promise, hay timeout lại thành 1 lần re-render duy nhất để tối ưu hiệu năng.

---

### BÀI 3: CƠ CHẾ STATE HIỆN ĐẠI: USESTATE, USEREDUCER VÀ STATE COLOCATION `[Slides 18-23]`

#### 1. Quy tắc bất biến của Hooks (Rules of Hooks) `[Slide 19]`
1. **Chỉ gọi Hooks ở cấp cao nhất (Top-level):** Tuyệt đối không gọi hook bên trong vòng lặp `for`, điều kiện `if`, hoặc hàm lồng nhau (nested functions).
2. **Chỉ gọi Hooks từ React Function Component hoặc Custom Hook.**
- **Nguyên lý sâu xa:** React KHÔNG dùng tên biến hay ID để phân biệt hooks. Thay vào đó, React lưu trữ các hook trong một **danh sách liên kết đơn (Linked List)** tương ứng với Fiber node của component. Mỗi lần render, React dựa hoàn toàn vào **thứ tự gọi (call order)** cố định để trả về đúng giá trị tương ứng. Nếu ta đặt hook trong `if`, thứ tự bị xáo trộn, state của ô nhớ này sẽ bị gán nhầm cho ô nhớ khác!

#### 2. useState: Snapshot Mental Model & Khởi tạo trễ `[Slide 20]`
- **State là một bức ảnh Snapshot:** Khi gọi `setValue(newVal)`, giá trị của `value` trong phạm vi hàm hiện tại không đổi ngay lập tức mà chỉ có hiệu lực ở lần render kế tiếp.
- **Lazy Initialization (Khởi tạo trễ):**
  ```jsx
  // SAI: JSON.parse chạy trong MỌI LẦN re-render lãng phí CPU!
  const [items, setItems] = useState(JSON.parse(localStorage.getItem('cart')));

  // ĐÚNG: Chỉ thực thi duy nhất 1 lần khi component Mount
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart')));
  ```

#### 3. Nguyên tắc thiết kế cấu trúc State `[Slide 21]`
- **Gộp state luôn thay đổi cùng nhau:** Tránh tách lẻ nếu 2 biến luôn đi đôi (ví dụ `cursorX`, `cursorY`).
- **Tránh trạng thái mâu thuẫn (Impossible States):**
  ```jsx
  // Dễ mâu thuẫn: Có thể cả hai cùng là true!
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Chuẩn mực: Dùng state máy trạng thái (state machine enum)
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  ```
- **Không lưu dữ liệu dẫn xuất (Derived State):** Nếu giá trị có thể tính toán từ `props` hoặc `state` hiện có (ví dụ `fullName = firstName + ' ' + lastName`), hãy tính trực tiếp trong lúc render, không đưa vào `useState`.
- **Tránh trùng lặp:** Lưu ID thay vì clone toàn bộ object dữ liệu.

#### 4. State Colocation & Quản lý phức tạp với useReducer `[Slides 22-23]`
- **State Colocation (Đặt state gần nơi sử dụng nhất):**
  Đừng vội vàng đưa mọi state lên Context toàn cục. Nếu state chỉ phục vụ ô Search, hãy giữ nó tại `SearchInput` hoặc `SearchPanel`. Điều này thu hẹp phạm vi re-render, giúp code độc lập và dễ tái cấu trúc.
- **Khi nào chọn `useReducer` thay vì `useState`?**
  1. Khi một hành vi người dùng yêu cầu cập nhật nhiều trường state liên đới phức tạp.
  2. Khi state kế tiếp phụ thuộc nhiều vào trạng thái phức tạp trước đó.
  3. Khi cần kiểm thử logic chuyển đổi state (state transition) bằng Unit Test một cách độc lập mà không cần mount giao diện UI.

---

### BÀI 4: VÙNG NHỚ THAM CHIẾU VÀ TỐI ƯU HÓA: USEREF, USEMEMO, USECALLBACK `[Slides 24-27]`

#### 1. useRef: Chiếc hộp bí mật không gây Re-render `[Slide 24]`
- `useRef(initialValue)` trả về một plain object ổn định duy nhất có thuộc tính `{ current: initialValue }` xuyên suốt vòng đời component.
- **Hai đặc tính cốt lõi:**
  1. Thay đổi `ref.current` **KHÔNG BAO GIỜ** kích hoạt re-render.
  2. Giá trị được bảo toàn giữa các lần render.
- **Ứng dụng tiêu biểu:**
  - Nắm giữ tham chiếu trực tiếp đến DOM node (`inputRef.current.focus()`).
  - Lưu trữ biến ID của timer (`setInterval`), socket instance, hoặc cờ hủy request (`AbortController`).
  - Ghi nhớ giá trị của props/state ở lần render trước (Previous value).
- **CẤM KỴ NGHIÊM NGẶT:** Không được đọc hoặc ghi `ref.current` trong quá trình Render (ngoại trừ khởi tạo lười lần đầu). Việc đọc/ghi trong render làm hỏng tính thuần khiết và phá vỡ cơ chế hoạt động của Concurrent React!

#### 2. useMemo & useCallback: Bộ đôi ghi nhớ `[Slides 25-26]`
| API | Giá trị ghi nhớ | Mục đích cốt lõi | Khi nào nên dùng? |
|:---|:---|:---|:---|
| `React.memo(Component)` | Kết quả DOM ảo của component | Bỏ qua lần render của component con nếu props không đổi | Component con nặng, render thường xuyên với cùng props |
| `useMemo(() => fn(), deps)` | Kết quả tính toán của hàm | Cache giá trị tốn kém CPU giữa các lần render | Lọc, sắp xếp mảng lớn (> 1000 items), biến đổi đồ thị |
| `useCallback(fn, deps)` | Tham chiếu hàm (Function reference) | Giữ nguyên địa chỉ hàm, tránh làm component con bị re-render vô ích | Truyền callback xuống component con được bọc bởi `React.memo` |

- **Cảnh báo từ Vercel Best Practices:** Không lạm dụng `useMemo` bừa bãi. Chi phí so sánh mảng dependencies đôi khi còn tốn tài nguyên hơn việc chạy một phép tính đơn giản!

#### 3. Quản lý tác vụ nặng trong React 18: useTransition & useDeferredValue `[Slide 26-27]`
- Trong ứng dụng lớn, một thao tác gõ bàn phím vừa phải cập nhật giá trị ô input, vừa phải lọc bảng 10.000 dòng.
- `useTransition`: Phân loại cập nhật. Input là cập nhật khẩn cấp (urgent); lọc bảng là cập nhật không khẩn cấp (non-urgent) bọc trong `startTransition(() => setQuery(e.target.value))`.
- `useDeferredValue(query)`: Giữ cho input mượt mà 60fps, phần UI nặng bên dưới sẽ được React tự động trì hoãn vẽ cho đến khi luồng rảnh rỗi.

---

### BÀI 5: TRIẾT LÝ COMPONENT THUẦN KHIẾT (PURE COMPONENTS) VÀ REACT.STRICTMODE `[Slides 31-36]`

#### 1. Định nghĩa Component thuần khiết `[Slide 31]`
Một Function Component được coi là Pure khi và chỉ khi thỏa mãn 3 tiêu chí toán học:
1. **Cùng Input → Luôn cùng Output:** Nhận cùng `props`, `state`, và `context` sẽ luôn trả về chính xác cấu trúc JSX đó.
2. **Không đột biến dữ liệu bên ngoài (No Mutation):** Không bao giờ thay đổi bất kỳ biến hay object nào đã tồn tại trước khi hàm được gọi.
3. **Không tạo Side Effect trong lúc Render:** Không fetch API, không ghi `localStorage`, không sửa DOM thật trong lúc hàm đang chạy.

#### 2. Vấn đề khi Component bị nhiễm bẩn (Impure) `[Slide 32-33]`
Xét lỗi kinh điển từ tài liệu:
```jsx
// ❌ CỰC KỲ NGUY HIỂM: Biến nằm ngoài scope component
let guest = 0;

function Cup() {
  guest = guest + 1; // Sửa biến ngoài!
  return <h2>Tách trà cho khách số #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup />
      <Cup />
      <Cup />
    </>
  );
}
```
- **Hậu quả:** Kết quả render phụ thuộc vào số lần component được gọi. Nếu React chạy ngầm một tính năng tối ưu, số khách sẽ nhảy vọt lên `4, 5, 6` thay vì `1, 2, 3`.
- **Cách sửa đúng:** Truyền `guest` qua props hoặc quản lý bằng state cục bộ!

#### 3. Xử lý hàm không tất định: Date() và Math.random() `[Slide 35]`
- Nếu viết `return <p>{new Date().toLocaleTimeString()}</p>;`, component trở nên bất định (mỗi mili-giây trả về một chuỗi khác nhau).
- **Giải pháp chuẩn:**
  ```jsx
  // Giữ tính tất định: Khởi tạo giá trị ban đầu cố định
  const [fixedTime] = useState(() => new Date().toLocaleTimeString());
  ```
  Hoặc sử dụng `useEffect` để kích hoạt đồng hồ sau khi đã render.

#### 4. "Vũ khí rèn luyện" React.StrictMode `[Slide 36]`
- `StrictMode` là công cụ độc quyền trong môi trường Development (hoàn toàn không ảnh hưởng Production).
- **Cơ chế hoạt động:** React cố tình **gọi hàm component 2 lần (Double Render)** và chạy chu kỳ **Effect setup → Cleanup → Setup** ngay lập tức khi Mount.
- **Mục đích:** Giúp lập trình viên thấy ngay các lỗi đột biến biến toàn cục (như biến `guest` ở trên sẽ tăng gấp đôi) và các lỗi quên viết hàm cleanup trong `useEffect`.

---

### BÀI 6: SIDE EFFECTS VÀ MÔ HÌNH ĐỒNG BỘ HÓA VỚI USEEFFECT `[Slides 37-43]`

#### 1. Định nghĩa chuẩn xác về Side Effect `[Slide 37-38]`
- **Side Effect (Tác dụng phụ):** Bất kỳ thao tác nào tương tác với "thế giới bên ngoài" phạm vi tính toán JSX của React:
  - Gửi HTTP request / Fetch API.
  - Thiết lập timer (`setTimeout`, `setInterval`).
  - Ghi dữ liệu vào `localStorage`, `sessionStorage`, hoặc Cookies.
  - Đăng ký lắng nghe sự kiện (`window.addEventListener`).
  - Thao tác trực tiếp với DOM thật (`document.title = ...`, `element.focus()`).
  - Kết nối WebSocket hoặc WebRTC.

#### 2. Mô hình đồng bộ hóa 3 câu hỏi (Synchronization Mental Model) `[Slide 40-41]`
Một Effect hoàn chỉnh và chuyên nghiệp phải trả lời trọn vẹn 3 câu hỏi:
1. **Hệ thống bên ngoài nào cần đồng bộ?** (Ví dụ: Chat Room Server).
2. **Thiết lập kết nối (Setup) như thế nào với props/state hiện tại?** (`connection.connect()`).
3. **Dọn dẹp (Cleanup) như thế nào khi dữ liệu thay đổi hoặc component biến mất?** (`connection.disconnect()`).

#### 3. Sự thật gây sốc: Cleanup không chỉ chạy khi Unmount! `[Slide 42-43]`
- Rất nhiều lập trình viên lầm tưởng hàm return trong `useEffect` chỉ chạy khi component bị hủy (Unmount).
- **Sự thật của React:** Hàm Cleanup chạy:
  1. Ngay trước khi **chạy lại Effect mới** (khi dependencies thay đổi).
  2. Và khi component **Unmount** khỏi cây giao diện.
- **Tại sao phải như vậy?** Hãy tưởng tượng component nhận prop `roomId`. Ban đầu `roomId = 'general'`. Khi người dùng đổi sang `roomId = 'vip'`, React TRƯỚC HẾT phải ngắt kết nối phòng `'general'` (chạy cleanup của effect trước), rồi mới mở kết nối phòng `'vip'` (chạy effect mới). Nếu chỉ dọn dẹp lúc unmount, ứng dụng sẽ bị rò rỉ đồng thời hàng chục kết nối chạy ngầm!

---

### BÀI 7: XỬ LÝ BẤT ĐỒNG BỘ TRONG PRODUCTION: RACE CONDITIONS VÀ UI STATE PATTERNS `[Slides 42-43, 46]`

#### 1. Cạm bẫy Race Condition trong tìm kiếm / chuyển tab `[Slide 43]`
- **Kịch bản lỗi:**
  1. Người dùng bấm chọn User A (gửi Request A — mất 2000ms để phản hồi).
  2. Người dùng nhanh tay bấm chọn User B (gửi Request B — mạng nhanh, chỉ mất 300ms để phản hồi).
  3. Kết quả User B hiển thị lên màn hình.
  4. Sau đó, Request A mới hoàn tất! Code cập nhật đè dữ liệu của User A lên màn hình, trong khi tab đang chọn vẫn là User B!
- **Giải pháp chuẩn sản xuất: `AbortController` tích hợp trong Cleanup:**
  ```javascript
  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`https://reqres.in/api/users/${userId}`, {
          signal: controller.signal
        });
        const data = await res.json();
        setUserData(data.data);
      } catch (err) {
        if (err.name === 'AbortError') {
          // Bỏ qua lỗi do chủ động hủy request, không hiển thị cho user!
          return;
        }
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();

    // DỌN DẸP: Khi userId đổi hoặc unmount, hủy ngay request đang bay!
    return () => controller.abort();
  }, [userId]);
  ```

#### 2. Bộ quy tắc UI State (React UI Patterns)
- **Quy tắc vàng:** Chỉ hiển thị Loading Spinner / Skeleton khi **CHƯA CÓ DỮ LIỆU ĐỂ HIỂN THỊ**. Tránh chớp nháy (flashing) màn hình khi đang fetch ngầm dữ liệu mới.
- **Trạng thái Nút bấm (Button State):** Luôn `disabled` nút khi đang gửi request (`isSubmitting`) để chống tình trạng người dùng click liên tục gây duplicate giao dịch.
- **Trạng thái Rỗng (Empty State):** Luôn cung cấp UI thân thiện khi danh sách tìm kiếm không có kết quả (`No results found for "..."`).
- **Phân tầng thông báo lỗi:** Không bao giờ "nuốt chửng" lỗi (`catch(e){}`). Hãy phân loại: lỗi form (inline), lỗi mạng có thể thử lại (toast/banner kèm nút Retry), lỗi sập hệ thống (Error Boundary).

---

### BÀI 8: ĐO ĐẠC DOM VỚI USELAYOUTEFFECT VÀ ỨNG DỤNG THỰC HÀNH REQRES API `[Slides 44-46]`

#### 1. So sánh đối đầu: useEffect vs useLayoutEffect `[Slides 44-45]`
```
RENDER (Tính VDOM)
       ↓
COMMIT (Ghi vào DOM thật)
       ↓
[useLayoutEffect chạy đồng bộ] ──> Đọc chiều cao, vị trí DOM, chỉnh lại style
       ↓
BROWSER PAINT (Trình duyệt vẽ lên màn hình - Người dùng nhìn thấy)
       ↓
[useEffect chạy bất đồng bộ]  ──> Fetch API, Subscription, Ghi Analytics
```
- **Khi nào BẮT BUỘC dùng `useLayoutEffect`?**
  - Khi cần đo kích thước thật của một phần tử DOM (chiều dài, chiều rộng, tọa độ `getBoundingClientRect()`) để định vị tooltip, popover hoặc dropdown ngay sát cạnh nó.
  - Nếu dùng `useEffect` trong trường hợp này, người dùng sẽ thấy tooltip xuất hiện ở góc màn hình rồi mới nhảy về vị trí đúng (gây giật màn hình - visual flicker).
- **Cảnh báo:** `useLayoutEffect` chặn đứng quá trình vẽ của trình duyệt (blocks browser paint). Lạm dụng nó sẽ khiến giao diện bị đơ giật!

#### 2. Đề tài thực hành Slide 46: Ứng dụng ReqRes Explorer
- **Yêu cầu:** Xây dựng ứng dụng web lấy dữ liệu từ `https://reqres.in/api/users`, có tính năng:
  1. Tìm kiếm người dùng theo tên (Debounced Search chống spam API).
  2. Phân trang dữ liệu (Pagination với các trang 1, 2...).
  3. Quản lý trạng thái hoàn chỉnh: Skeleton Loading, Error Banner có nút Retry, Empty State.
  4. Chống race condition với `AbortController`.

---

## 3. EXAMPREP AI: NGÂN HÀNG CÂU HỎI PHÂN TẦNG & DỰ ĐOÁN ĐỀ THI

### 🟩 CẤP ĐỘ DỄ: ĐỊNH NGHĨA & GHI NHỚ LÝ THUYẾT (Guaranteed Marks)

#### Câu 1 `[Slide 13]`: Trình bày bản chất và tính chất quan trọng nhất của Render Phase trong Functional Component.
- **Đáp án:** Render Phase là giai đoạn React gọi hàm component để tính toán cây Virtual DOM (VDOM) mới và so sánh với VDOM cũ (Reconciliation/Diffing) nhằm lên danh sách thay đổi.
- **Tính chất sống còn:** Phải tuyệt đối Thuần khiết (Pure) — không được chứa bất kỳ side effect nào (như gọi API, sửa DOM, thay đổi biến bên ngoài) vì pha này có thể bị React gọi nhiều lần hoặc hủy bỏ.

#### Câu 2 `[Slide 19]`: Nêu 2 quy tắc bất biến của React Hooks (Rules of Hooks) và giải thích tại sao React cần quy tắc này.
- **Đáp án:**
  1. Chỉ gọi hooks ở cấp cao nhất (top-level) của component, không đặt trong `if`, vòng lặp, hay hàm lồng.
  2. Chỉ gọi hooks từ React Function Component hoặc Custom Hook.
- **Giải thích:** React dựa hoàn toàn vào **thứ tự gọi (call order)** của hooks giữa các lần render để map đúng giá trị trong mảng/danh sách liên kết nội bộ. Xáo trộn thứ tự sẽ làm hỏng dữ liệu state.

#### Câu 3 `[Slide 31]`: Thế nào là một React Component thuần khiết (Pure Component)?
- **Đáp án:** Là component hoạt động như một hàm thuần khiết: Cùng input (props, state, context) luôn cho cùng output JSX; không làm biến đổi bất kỳ dữ liệu nào nằm ngoài phạm vi của nó; và không sinh side effect trong lúc chạy hàm.

#### Câu 4 `[Slide 36]`: React.StrictMode hoạt động như thế nào trong môi trường Development?
- **Đáp án:** StrictMode kích hoạt các kiểm tra bổ sung để phát hiện lỗi sớm: Nó cố tình gọi render component 2 lần (Double Render), chạy chu kỳ setup -> cleanup -> setup của `useEffect`, và gọi reducer/initializer thêm một lần nữa. Cơ chế này tự động vô hiệu hóa trên bản Production.

---

### 🟨 CẤP ĐỘ TRUNG BÌNH: GIẢI THÍCH, SO SÁNH & SUY LUẬN CODE (Mid-Paper Marks)

#### Câu 5 `[Slide 16]`: Đoạn mã sau in ra giá trị gì? Giải thích cơ chế Snapshot và Batching.
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  return <button onClick={handleClick}>{count}</button>;
}
```
- **Đáp án:** Khi click, `count` chỉ hiển thị `1`, không phải `3`.
- **Giải thích:** Trong lần render hiện tại, `count` được đóng băng ở giá trị `0` (Snapshot). Cả ba lệnh `setCount` đều đọc `count = 0` nên đều yêu cầu cập nhật thành `0 + 1 = 1`. Để tăng lên 3, phải dùng updater function: `setCount(prev => prev + 1)`.

#### Câu 6 `[Slide 44-45]`: Phân biệt sự khác nhau về thời điểm thực thi và trường hợp sử dụng giữa `useEffect` và `useLayoutEffect`.
- **Bảng so sánh:**
  - `useLayoutEffect`: Chạy **đồng bộ ngay sau khi DOM được cập nhật nhưng trước khi trình duyệt vẽ (paint)**. Dùng khi cần đo đạc kích thước DOM thật (`getBoundingClientRect`) hoặc thay đổi style để chống giật nhấp nháy giao diện. Nhược điểm: Chặn luồng vẽ của browser.
  - `useEffect`: Chạy **bất đồng bộ sau khi trình duyệt đã vẽ xong giao diện lên màn hình**. Phù hợp với 95% tác vụ side effects thông thường (fetch API, timer, lắng nghe sự kiện, analytics) để đảm bảo độ mượt của UI.

#### Câu 7 `[Slide 11]`: Tại sao việc thay đổi thuộc tính `key` lại có thể reset toàn bộ state của một component?
- **Đáp án:** `key` là định danh danh tính (Identity) mà React dùng để đối chiếu trong quá trình Reconciliation. Khi `key` thay đổi (dù component vẫn nằm nguyên vị trí cũ trong cây), React xác định đây là một thực thể hoàn toàn khác. React lập tức Unmount instance cũ (hủy state, chạy cleanup) và Mount một instance mới tinh với state ban đầu.

---

### 🟥 CẤP ĐỘ KHÓ: BẪY CODE, TỐI ƯU HÓA & KIẾN TRÚC HỆ THỐNG (Score Separators)

#### Câu 8 `[Slide 33]`: Chỉ ra lỗi nghiêm trọng trong đoạn mã sau và viết lại theo chuẩn Component thuần khiết:
```jsx
let guest = 0;
function Cup() {
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}
```
- **Phân tích lỗi:** Biến `guest` nằm ở phạm vi ngoài component và bị thay đổi (mutation) trong lúc render. Khi React re-render hoặc chạy trong StrictMode (double render), giá trị `guest` sẽ nhảy vọt bất thường, phá vỡ tính tất định của UI.
- **Sửa lại chuẩn:**
  ```jsx
  function Cup({ guestNumber }) {
    return <h2>Tea cup for guest #{guestNumber}</h2>;
  }
  export default function TeaSet() {
    return (
      <>
        <Cup guestNumber={1} />
        <Cup guestNumber={2} />
        <Cup guestNumber={3} />
      </>
    );
  }
  ```

#### Câu 9 `[Slide 43]`: Viết một custom hook `useFetchUser(userId)` hoàn chỉnh giải quyết triệt để vấn đề Race Condition và Memory Leak khi component unmount.
- **Giải pháp chuẩn:**
  ```jsx
  function useFetchUser(userId) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const controller = new AbortController();

      async function fetchData() {
        setLoading(true);
        setError(null);
        try {
          const res = await fetch(`https://reqres.in/api/users/${userId}`, {
            signal: controller.signal
          });
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          const json = await res.json();
          setData(json.data);
        } catch (err) {
          if (err.name !== 'AbortError') {
            setError(err.message);
          }
        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      }

      fetchData();

      return () => controller.abort(); // Hủy request cũ ngay lập tức!
    }, [userId]);

    return { data, loading, error };
  }
  ```

---

## 4. BẢNG CHẨN ĐOÁN LỖI THƯỜNG GẶP (TROUBLESHOOTING MATRIX)

| Triệu chứng lỗi | Nguyên nhân gốc rễ (Root Cause) | Giải pháp xử lý chuẩn xác |
|:---|:---|:---|
| Dữ liệu tìm kiếm cũ đè lên dữ liệu mới khi gõ nhanh | **Race Condition:** Request cũ phản hồi sau request mới | Sử dụng `AbortController` trong hàm cleanup của `useEffect` để hủy request bay dở. |
| Giao diện bị nhấp nháy (flicker) khi căn chỉnh Tooltip | Dùng `useEffect` căn chỉnh sau khi trình duyệt đã vẽ vị trí cũ | Đổi sang `useLayoutEffect` để đo đạc DOM và định vị trước khi browser paint. |
| Console log chạy 2 lần trong useEffect khi mới mở app | `React.StrictMode` cố tình chạy test trong môi trường Dev | Đây là hành vi bình thường để kiểm tra hàm cleanup. Không cần sửa nếu đã có cleanup. |
| `count` trong setInterval luôn là giá trị ban đầu (`0`) | **Stale Closure:** Effect dependency array để trống `[]` | Dùng functional update `setCount(c => c + 1)` hoặc đưa `count` vào deps. |
| Input gõ bị giật lag khi danh sách bên dưới đang filter | Lọc danh sách nặng đang chặn luồng render chính | Dùng `useDeferredValue` hoặc `useTransition` để ưu tiên cập nhật input trước. |
| Toàn bộ input trong form bị reset khi đổi tab | Component đổi `key` hoặc vị trí trong cây, dẫn đến Remount | Đặt `key` ổn định hoặc chuyển state form lên component cha (Lifting state up). |
