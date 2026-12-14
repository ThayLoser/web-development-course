/**
 * ReactJS (Part 2) Interactive Mastery Lab - Week 06
 * Implements 10 integrated skills:
 * lesson-generator, examprep-ai, explain-like-socrates, tutorial-engineer,
 * frontend-api-integration-patterns, react-ui-patterns, react-best-practices,
 * react-patterns, react-modernization, learn.
 */

// ==========================================
// 1. DATA: 8 LESSONS CURRICULUM DEFINITION
// ==========================================
const LESSONS_DATA = [
  {
    id: 1,
    badge: "Bài 1",
    title: "Sự Chuyển Dịch Mô Hình: Class Lifecycle Sang Functional Hooks",
    subtitle: "Chuyển từ tư duy phương thức vòng đời sự kiện sang tư duy trạng thái hiển thị (Snapshot).",
    slideRef: "Slide 03 - 09, 17, 30",
    estTime: "8 phút đọc",
    difficulty: "🟩 Dễ",
    categoryId: 1,
    objectives: [
      "Hiểu rõ 3 cấp độ lifecycle trong React: Component Lifecycle, Render Cycle và Effect Lifecycle (Slide 3).",
      "Nhận diện 3 nhược điểm lớn của Class Component: logic phân mảnh, this binding và wrapper hell (Slide 4-7).",
      "Nắm vững bước ngoặt React 16.8: Functional Component không còn 'stateless' và tư duy 'Phases' thay cho 'Methods' (Slide 8-9)."
    ],
    socratic: {
      dialogue: "Này người bạn, khi một diễn viên bước lên sân khấu biểu diễn ba màn kịch, người đó là một sinh mệnh liên tục thay đổi cảm xúc theo thời gian. Nhưng nếu ta chụp ba bức ảnh tĩnh của người đó ở ba màn, mỗi bức ảnh có tự sinh ra hay chết đi không? - Không, mỗi bức ảnh là một lát cắt đóng băng của khoảnh khắc đó! - Chính xác! Class component giống như người diễn viên sống trên sân khấu, cố phản ứng với từng lời nhắc của đạo diễn (didMount, didUpdate). Còn Functional Component trong React hiện đại chỉ là một hàm chụp ảnh: mỗi lần state thay đổi, React lại bấm máy một lần, chuyển props và state hiện tại thành một bức ảnh JSX mới!",
      reflection: "Nếu mỗi lần render là một bức ảnh snapshot độc lập, tại sao ta lại cần nhớ phương thức 'didUpdate' nữa?"
    },
    contentHtml: `
      <h3>1. Ba cấp độ Lifecycle trong React (Slide 3)</h3>
      <table class="concept-table">
        <thead>
          <tr><th>Cấp độ</th><th>Bản chất hoạt động</th><th>Ý nghĩa thực tiễn</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Component lifecycle</strong></td>
            <td>Component xuất hiện (Mount), tồn tại và bị loại bỏ (Unmount).</td>
            <td>Gắn liền với vòng đời của nút cây UI trên màn hình.</td>
          </tr>
          <tr>
            <td><strong>Render cycle</strong></td>
            <td>Một lần React tính toán lại UI khi props hoặc state thay đổi.</td>
            <td>Là quá trình hàm Component được gọi lại để tính Virtual DOM mới.</td>
          </tr>
          <tr>
            <td><strong>Effect lifecycle</strong></td>
            <td>Một quá trình đồng bộ bên ngoài được bắt đầu rồi dọn dẹp.</td>
            <td>Độc lập với Component Lifecycle, có thể chạy/dọn dẹp nhiều lần.</td>
          </tr>
        </tbody>
      </table>

      <h3>2. Vấn đề của Class Component cổ điển (Slide 4 - 7)</h3>
      <p>Trước React 16.8, các ứng dụng bị chia cắt cứng nhắc thành <em>Container Component</em> (Class, Stateful, phức tạp) và <em>Presentational Component</em> (Function, Stateless, đơn giản).</p>
      <p><strong>Cơn đau đầu lớn nhất: Phân mảnh Logic (Slide 7):</strong></p>
      <div class="code-block-wrap">
        <div class="code-header"><span>ClassComponent.jsx — Logic cùng một timer bị xé đôi</span></div>
        <pre class="code-body"><code><span class="code-keyword">componentDidMount</span>() {
  <span class="code-comment">// Khởi tạo timer ở ĐẦU vòng đời</span>
  <span class="code-keyword">this</span>.timer = <span class="code-fn">setInterval</span>(<span class="code-keyword">this</span>.tick, 1000);
}
<span class="code-keyword">componentWillUnmount</span>() {
  <span class="code-comment">// Phải nhớ dọn dẹp timer ở CUỐI vòng đời</span>
  <span class="code-fn">clearInterval</span>(<span class="code-keyword">this</span>.timer);
}</code></pre>
      </div>
      <p>Hai đoạn code cùng phục vụ một chức năng nhưng lại bị ép buộc nằm ở hai phương thức xa cách nhau. Nếu một component có 3 tính năng (Timer, WebSocket, Event Listener), code sẽ bị trộn lẫn hỗn loạn trong cả hai hàm này!</p>

      <h3>3. Bước ngoặt React 16.8: Từ "Methods" sang "Phases" (Slide 8 - 9)</h3>
      <p>Hooks ra đời cho phép Functional Component lưu giữ state và thực thi side effects mà không cần class. Tư duy lập trình dịch chuyển hoàn toàn:</p>
      <ul>
        <li><strong>Class Component (Cũ):</strong> Tư duy theo sự kiện thời gian — <em>"Làm gì khi sự kiện X xảy ra?" (Did mount? Did update?)</em>.</li>
        <li><strong>Functional Component (Mới):</strong> Tư duy theo trạng thái đồng bộ — <em>"Với state hiện tại, UI nên trông như thế nào?"</em>.</li>
      </ul>
    `,
    simulator: {
      title: "Mô phỏng: Function Re-render ≠ Component Remount (Slide 9-10)",
      description: "Thử bấm Re-render để quan sát hàm được gọi lại với Props mới, nhưng ID Component và State vẫn được bảo toàn nguyên vẹn:",
      buttons: [
        { id: "sim1-render-btn", text: "🔄 Kích hoạt Re-render", action: "reRenderFunctionDemo" },
        { id: "sim1-reset-btn", text: "♻️ Reset trạng thái", action: "resetSim1" }
      ],
      initOutput: "Component <UserCard user='Alice' /> đã mount lần #1 (State nội bộ: count = 0)"
    },
    flashcards: [
      {
        tag: "Khái niệm",
        prompt: "Phân biệt sự khác nhau cơ bản giữa 'Re-render' và 'Remount'?",
        answer: "Re-render là khi hàm component được gọi lại với props/state mới nhưng vẫn giữ nguyên danh tính và state cũ. Remount là khi component bị gỡ khỏi cây UI rồi tạo mới hoàn toàn, làm mất sạch state cũ.",
        hint: "Xem Slide 09 - 10"
      },
      {
        tag: "Lịch sử & Vấn đề",
        prompt: "Tại sao Class Component lại gây khó khăn khi tái sử dụng logic timer hoặc socket?",
        answer: "Vì logic thiết lập (start) bị bắt buộc đặt ở componentDidMount, còn dọn dẹp (cleanup) lại bị tách sang componentWillUnmount, khiến code bị phân mảnh và khó gom nhóm.",
        hint: "Xem Slide 06 - 07"
      }
    ],
    quiz: {
      question: "Câu nào sau đây mô tả ĐÚNG NHẤT về sự thay đổi tư duy từ Class sang Functional Component trong React (Slide 8)?",
      options: [
        "A. Chuyển từ việc xử lý 'Làm gì khi sự kiện X xảy ra' sang 'UI nên trông như thế nào với state hiện tại'.",
        "B. Functional Component làm component chạy nhanh hơn vì không cần render lại.",
        "C. Class component bị khai tử hoàn toàn và không còn chạy được trong React 18.",
        "D. Hooks là cơ chế phép thuật cho phép biến JavaScript function thành Class ngầm."
      ],
      correctIndex: 0,
      feedback: {
        correct: "Chính xác! Slide 08 khẳng định: Tư duy chuyển từ 'Methods' (Did mount / Did update) sang 'Phases' (Snapshot: UI đồng bộ với state hiện tại).",
        wrong: "Chưa đúng. Đáp án A là chính xác theo Slide 08: Chuyển từ tư duy can thiệp sự kiện thời điểm sang tư duy đồng bộ hóa giao diện."
      }
    }
  },

  {
    id: 2,
    badge: "Bài 2",
    title: "Danh Tính Component, Khóa 'Key' Và Pipeline Render - Commit",
    subtitle: "Khám phá quy trình đối chiếu Reconciliation, đường ống 3 pha và cơ chế Batching cập nhật.",
    slideRef: "Slide 10 - 16",
    estTime: "10 phút đọc",
    difficulty: "🟨 Trung bình",
    categoryId: 1,
    objectives: [
      "Hiểu nguyên lý State thuộc về Vị trí danh tính (Component Identity) trong cây UI (Slide 10).",
      "Lý giải tại sao thay đổi 'key' lại ép buộc React Unmount và Reset State (Slide 11).",
      "Nắm vững đường ống 3 pha: Trigger → Render (Pure diffing) → Commit (Sync DOM mutation) (Slide 12-15).",
      "Giải mã câu đố Snapshot & Batching: setCount(count + 1) x 3 (Slide 16)."
    ],
    socratic: {
      dialogue: "Hãy tưởng tượng bạn vào một nhà hàng sang trọng. Người phục vụ ghi lại yêu cầu của bạn lên một phiếu bàn ăn có số bàn #5. Nếu bạn đổi món 3 lần, người phục vụ ghi đè lên phiếu hay xé phiếu vứt đi? - Ghi tiếp lên phiếu bàn số #5! - Vậy nếu bạn thanh toán rồi rời đi, sau đó một vị khách mới ngồi vào bàn #5, người phục vụ có dùng lại danh sách món cũ của bạn không? - Tuyệt đối không, đó là một lượt khách mới! - Đúng vậy! Trong React, vị trí của component trong cây DOM ảo chính là số bàn. Miễn là bàn đó không đổi, React giữ nguyên state. Nhưng nếu bạn cấp một chiếc 'key' mới, React biết đó là vị khách hoàn toàn khác và sẽ dọn sạch bàn từ đầu!",
      reflection: "Nếu Render Phase chỉ là lúc lập kế hoạch, điều gì sẽ xảy ra nếu ta gọi API ngay trong lúc đang tính toán kế hoạch đó?"
    },
    contentHtml: `
      <h3>1. State thuộc về Component Identity, không phải tên hàm (Slide 10)</h3>
      <p>React không lưu state bên trong hàm JavaScript của bạn. State được gắn vào <strong>nút vị trí (Fiber Node)</strong> trên cây cấu trúc UI.</p>
      <ul>
        <li>Nếu React nhận thấy cùng một component tiếp tục tồn tại ở cùng vị trí logic: <strong>State được bảo toàn qua các lần re-render</strong>.</li>
        <li>Nếu component bị đổi vị trí cấu trúc hoặc bị thay thế: <strong>Component cũ bị Unmount, toàn bộ state bị hủy</strong>.</li>
      </ul>

      <h3>2. Thuộc tính 'key' và việc Reset State (Slide 11)</h3>
      <p><code>&lt;UserProfile key={userId} userId={userId} /&gt;</code></p>
      <p>Khi <code>userId</code> thay đổi từ <code>101</code> sang <code>205</code>, thuộc tính <code>key</code> thay đổi. React xem đây là danh tính hoàn toàn khác. React lập tức:</p>
      <ol>
        <li>Unmount instance của UserProfile A (chạy cleanup).</li>
        <li>Khởi tạo và Mount instance của UserProfile B (toàn bộ state nội bộ như form input, tabs được reset về ban đầu).</li>
      </ol>

      <h3>3. Pipeline 3 giai đoạn: Trigger → Render → Commit (Slide 12-15)</h3>
      <table class="concept-table">
        <thead>
          <tr><th>Giai đoạn</th><th>Đặc điểm hoạt động</th><th>Tính chất cốt lõi</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Render Phase</strong> (Tính toán)</td>
            <td>React gọi hàm component, lấy Virtual DOM mới và chạy đối chiếu Diffing (Reconciliation).</td>
            <td><strong>PHẢI THUẦN KHIẾT (Pure):</strong> Không được phép chứa side effect vì có thể bị ngắt/tính lại nhiều lần.</td>
          </tr>
          <tr>
            <td><strong>2. Commit Phase</strong> (Ghi dữ liệu)</td>
            <td>React áp dụng các thay đổi đã tính toán lên DOM thật một cách đồng bộ.</td>
            <td>Chạy 1 lần duy nhất cho mỗi đợt cập nhật. <code>useLayoutEffect</code> chạy ở cuối pha này.</td>
          </tr>
          <tr>
            <td><strong>3. Paint & Effect</strong></td>
            <td>Trình duyệt vẽ điểm ảnh (Paint). Sau đó <code>useEffect</code> mới được gọi bất đồng bộ.</td>
            <td>Không làm chặn luồng tương tác của người dùng.</td>
          </tr>
        </tbody>
      </table>

      <h3>4. Câu đố kinh điển về Batching và Snapshot (Slide 16)</h3>
      <p>Xét hai trường hợp khi click nút bấm với state ban đầu <code>count = 0</code>:</p>
      <div class="code-block-wrap">
        <div class="code-header"><span>BatchingDemo.jsx</span></div>
        <pre class="code-body"><code><span class="code-comment">// Tình huống A: Đọc từ Snapshot hiện tại (count = 0)</span>
<span class="code-fn">setCount</span>(count + 1); <span class="code-comment">// Yêu cầu đặt count = 0 + 1 = 1</span>
<span class="code-fn">setCount</span>(count + 1); <span class="code-comment">// Vẫn đọc count = 0, yêu cầu đặt count = 0 + 1 = 1</span>
<span class="code-fn">setCount</span>(count + 1); <span class="code-comment">// Kết quả sau render: count CHỈ TĂNG 1!</span>

<span class="code-comment">// Tình huống B: Dùng hàm cập nhật nối tiếp (Functional Updater)</span>
<span class="code-fn">setCount</span>(c =&gt; c + 1); <span class="code-comment">// Hàng đợi: 0 -&gt; 1</span>
<span class="code-fn">setCount</span>(c =&gt; c + 1); <span class="code-comment">// Hàng đợi: 1 -&gt; 2</span>
<span class="code-fn">setCount</span>(c =&gt; c + 1); <span class="code-comment">// Kết quả sau render: count TĂNG ĐÚNG 3!</span></code></pre>
      </div>
    `,
    simulator: {
      title: "Mô phỏng: Snapshot Batching vs Functional Updater (Slide 16)",
      description: "Bấm thử để kiểm chứng sự khác biệt giữa gọi setCount(count+1) x 3 và setCount(c => c+1) x 3:",
      buttons: [
        { id: "sim2-snapshot-btn", text: "⚡ Chạy setCount(count + 1) x 3", action: "runSnapshotBatch" },
        { id: "sim2-functional-btn", text: "🚀 Chạy setCount(c => c + 1) x 3", action: "runFunctionalBatch" },
        { id: "sim2-reset-btn", text: "♻️ Reset đếm", action: "resetSim2" }
      ],
      initOutput: "Giá trị State hiện tại: count = 0"
    },
    flashcards: [
      {
        tag: "Pipeline",
        prompt: "Tại sao Render Phase trong React lại bắt buộc phải là một Pure function?",
        answer: "Vì trong React 18+ (Concurrent Mode), Render Phase có thể bị tạm dừng, hủy bỏ hoặc lặp lại nhiều lần nếu có tác vụ khẩn cấp hơn. Nếu có side effect trong render, ứng dụng sẽ bị lỗi trạng thái không lường trước.",
        hint: "Xem Slide 13 - 15"
      },
      {
        tag: "State Mechanics",
        prompt: "Tại sao 3 lệnh setCount(count + 1) liên tiếp lại chỉ làm state tăng thêm 1 đơn vị?",
        answer: "Vì mỗi lần render là một Snapshot. Giá trị của 'count' trong lần render đó là hằng số đóng băng. Cả 3 lệnh đều đọc cùng giá trị snapshot ban đầu và yêu cầu cập nhật cùng một số.",
        hint: "Xem Slide 16"
      }
    ],
    quiz: {
      question: "Điều gì sẽ xảy ra khi ta thay đổi thuộc tính `key` của một component từ 'user-1' sang 'user-2' (Slide 11)?",
      options: [
        "A. Component chỉ re-render và giữ nguyên toàn bộ state cũ trong form.",
        "B. React coi đó là component mới: Unmount instance cũ, hủy state cũ và Mount instance mới với state ban đầu.",
        "C. React báo lỗi cú pháp vì key chỉ được phép dùng trong thẻ <li> của danh sách.",
        "D. Trình duyệt vẽ lại toàn bộ trang web từ thẻ <html>."
      ],
      correctIndex: 1,
      feedback: {
        correct: "Chính xác! Đổi key báo hiệu cho React rằng danh tính (identity) đã thay đổi, dẫn đến Unmount instance cũ và Mount instance mới kèm reset state.",
        wrong: "Chưa đúng. Theo Slide 11, thay đổi key làm thay đổi Identity của component, khiến React hủy state cũ và Mount lại instance mới."
      }
    }
  },

  {
    id: 3,
    badge: "Bài 3",
    title: "Cơ Chế State Hiện Đại: useState, useReducer Và State Colocation",
    subtitle: "Thiết kế state tối ưu, tránh impossible states và tập trung logic chuyển trạng thái.",
    slideRef: "Slide 18 - 23",
    estTime: "9 phút đọc",
    difficulty: "🟩 Dễ",
    categoryId: 2,
    objectives: [
      "Tuân thủ nghiêm ngặt 2 Quy tắc của Hooks (Rules of Hooks) và hiểu cấu trúc danh sách liên kết ngầm (Slide 19).",
      "Ứng dụng Lazy Initialization trong useState để tránh lãng phí CPU khi re-render (Slide 20).",
      "Thực hành nguyên tắc State Colocation: đặt state gần nơi sử dụng nhất và tránh Derived State (Slide 21-22).",
      "Áp dụng useReducer cho các chuyển tiếp trạng thái phức tạp, dễ dàng kiểm thử (Slide 23)."
    ],
    socratic: {
      dialogue: "Nếu một người thợ mộc có thể tính được diện tích một chiếc bàn từ Chiều dài và Chiều rộng đã đo, người đó có nên khắc cố định con số Diện tích lên mặt bàn gỗ không? - Khắc lên làm gì, lỡ cưa bớt chiều dài thì số diện tích trên bàn thành ra sai bét! - Rất có lý! Vậy tại sao nhiều lập trình viên lại tạo một useState cho fullName khi họ đã có sẵn firstName và lastName trong state? - À! Khi họ đổi firstName mà quên cập nhật fullName, giao diện sẽ xuất hiện hai thông tin đá nhau! - Đúng vậy, đó chính là nguyên tắc: Không bao giờ biến dữ liệu có thể tính toán dẫn xuất thành state độc lập!",
      reflection: "Làm thế nào để nhận biết một state đang bị đặt quá cao trên cây component?"
    },
    contentHtml: `
      <h3>1. Hai quy tắc vàng của Hooks (Slide 19)</h3>
      <ol>
        <li><strong>Chỉ gọi Hooks ở cấp cao nhất (Top-level):</strong> Không gọi hook trong <code>if</code>, vòng lặp <code>for</code>, hay hàm lồng nhau.</li>
        <li><strong>Chỉ gọi Hooks từ React Function Component hoặc Custom Hook.</strong></li>
      </ol>
      <p><em>Tại sao?</em> React theo dõi state của từng hook thông qua <strong>thứ tự gọi (call order)</strong> trong một danh sách liên kết nội bộ. Nếu ta bọc hook trong điều kiện <code>if</code>, thứ tự gọi sẽ bị xáo trộn qua các lần render, khiến state của biến này bị trao nhầm cho biến khác!</p>

      <h3>2. useState: Khởi tạo trễ (Lazy Initialization) (Slide 20)</h3>
      <div class="code-block-wrap">
        <div class="code-header"><span>LazyInitDemo.jsx</span></div>
        <pre class="code-body"><code><span class="code-comment">// ❌ LÃNG PHÍ: JSON.parse và đọc localStorage chạy ở MỌI LẦN RE-RENDER</span>
<span class="code-keyword">const</span> [cart, setCart] = <span class="code-fn">useState</span>(JSON.<span class="code-fn">parse</span>(localStorage.<span class="code-fn">getItem</span>(<span class="code-str">'cart'</span>) || <span class="code-str">'[]'</span>));

<span class="code-comment">// ✅ TỐI ƯU (Lazy init): Chỉ chạy 1 lần duy nhất khi component MOUNT</span>
<span class="code-keyword">const</span> [cart, setCart] = <span class="code-fn">useState</span>(() =&gt; {
  <span class="code-keyword">return</span> JSON.<span class="code-fn">parse</span>(localStorage.<span class="code-fn">getItem</span>(<span class="code-str">'cart'</span>) || <span class="code-str">'[]'</span>);
});</code></pre>
      </div>

      <h3>3. Nguyên tắc vàng thiết kế cấu trúc State (Slide 21 - 22)</h3>
      <ul>
        <li><strong>Tránh các trạng thái mâu thuẫn (Impossible States):</strong> Thay vì dùng <code>const [isLoading, setIsLoading] = useState(false); const [isSuccess, setIsSuccess] = useState(false);</code> (có thể cả 2 cùng bằng true), hãy dùng một biến trạng thái duy nhất: <code>status = 'idle' | 'loading' | 'success' | 'error'</code>.</li>
        <li><strong>Không lưu dữ liệu dẫn xuất (Derived State):</strong> Nếu có thể tính được từ props/state, hãy tính trực tiếp trong lúc render.</li>
        <li><strong>State Colocation:</strong> Đặt state ở component con gần nơi sử dụng nhất. Đừng vội vàng đưa tất cả state lên Context toàn cục.</li>
      </ul>

      <h3>4. Khi nào dùng useReducer? (Slide 23)</h3>
      <p>Chọn <code>useReducer</code> khi logic chuyển tiếp state phức tạp, có nhiều action khác nhau (ADD_ITEM, DELETE_ITEM, CLEAR), hoặc khi ta muốn kiểm thử hàm reducer như một hàm toán học thuần khiết mà không cần mount giao diện.</p>
    `,
    simulator: {
      title: "Mô phỏng: useReducer Quản Lý Giỏ Hàng",
      description: "Thử phát các Action (Dispatch) vào Reducer thuần khiết để xem chuyển tiếp trạng thái chuẩn mực:",
      buttons: [
        { id: "sim3-add-btn", text: "➕ Dispatch: 'item_added'", action: "reducerAddItem" },
        { id: "sim3-clear-btn", text: "🗑️ Dispatch: 'cart_cleared'", action: "reducerClear" }
      ],
      initOutput: "Giỏ hàng hiện tại: { itemsCount: 0, totalPrice: 0, status: 'idle' }"
    },
    flashcards: [
      {
        tag: "Quy tắc Hooks",
        prompt: "Tại sao React cấm tuyệt đối việc gọi useState hoặc useEffect bên trong câu lệnh 'if'?",
        answer: "Vì React quản lý state theo thứ tự gọi (call order) cố định của hooks trong mảng liên kết nội bộ. Đặt hook trong 'if' làm lệch chỉ số thứ tự, dẫn đến lỗi runtime và gán nhầm state.",
        hint: "Xem Slide 19"
      },
      {
        tag: "Tối ưu State",
        prompt: "Lazy Initialization trong useState hoạt động như thế nào và dùng khi nào?",
        answer: "Truyền một hàm callback vào useState(() => computeExpensiveValue()). Hàm này chỉ được gọi duy nhất 1 lần lúc Mount, giúp tránh tính toán lại hoặc đọc storage ở các lần re-render sau.",
        hint: "Xem Slide 20"
      }
    ],
    quiz: {
      question: "Tình huống nào sau đây vi phạm nguyên tắc thiết kế cấu trúc State trong React (Slide 21)?",
      options: [
        "A. Tạo 2 state riêng: firstName và lastName, sau đó tính fullName = `${firstName} ${lastName}` trong lúc render.",
        "B. Lưu trữ cả firstName, lastName và thêm một useState fullName độc lập để lưu tên đầy đủ.",
        "C. Dùng state status = 'loading' thay vì 3 biến boolean riêng biệt.",
        "D. Đặt state tìm kiếm bên trong SearchPanel thay vì nhấc lên App toàn cục."
      ],
      correctIndex: 1,
      feedback: {
        correct: "Chính xác! Đáp án B vi phạm nguyên tắc tránh 'Derived State'. Khi firstName đổi mà quên đổi fullName, state sẽ bị mâu thuẫn bất đồng bộ.",
        wrong: "Chưa đúng. Đáp án B là hành vi vi phạm vì tạo state dư thừa có thể tính toán được từ props/state khác."
      }
    }
  },

  {
    id: 4,
    badge: "Bài 4",
    title: "Vùng Nhớ Tham Chiếu Và Tối Ưu Hóa: useRef, useMemo, useCallback",
    subtitle: "Giữ dữ liệu không kích hoạt render, ghi nhớ phép tính nặng và quản lý Concurrency.",
    slideRef: "Slide 24 - 27",
    estTime: "9 phút đọc",
    difficulty: "🟨 Trung bình",
    categoryId: 2,
    objectives: [
      "Hiểu rõ đặc tính của useRef: giữ giá trị qua các render nhưng KHÔNG BAO GIỜ kích hoạt re-render (Slide 24).",
      "Tuân thủ điều cấm kỵ: Tuyệt đối không đọc/ghi ref.current trong Render Phase (Slide 24).",
      "Phân biệt chính xác bộ ba: React.memo vs useMemo vs useCallback (Slide 25-26).",
      "Làm quen với Concurrency trong React 18: useTransition và useDeferredValue (Slide 26-27)."
    ],
    socratic: {
      dialogue: "Nếu bạn có một cuốn sổ tay nhỏ trong túi áo để ghi chép số lần bạn đã hắt xì trong ngày, mỗi lần ghi một nét bút vào sổ, bạn có cần phải gọi điện thông báo cho tất cả bạn bè biết không? - Đương nhiên không, việc ghi sổ là chuyện riêng, gọi cho bạn bè thì họ mắng cho! - Rất chính xác! useRef chính là cuốn sổ tay trong túi áo của component: bạn thay đổi giá trị trong `ref.current` bao nhiêu lần tùy thích, React sẽ không bao giờ thông báo cho trình duyệt vẽ lại giao diện. Nhưng nhớ kỹ: Đừng bao giờ đọc cuốn sổ đó trong lúc bạn đang chụp ảnh kỷ yếu!",
      reflection: "Tại sao việc đọc và ghi ref.current ngay trong thân hàm render lại bị React cấm kỵ?"
    },
    contentHtml: `
      <h3>1. useRef: Ô nhớ có thể thay đổi (Slide 24)</h3>
      <p><code>const myRef = useRef(initialValue);</code></p>
      <ul>
        <li>Trả về một object duy nhất <code>{ current: initialValue }</code> tồn tại suốt vòng đời component.</li>
        <li><strong>Thay đổi <code>myRef.current</code> KHÔNG kích hoạt re-render!</strong></li>
        <li><em>Ứng dụng:</em> Nắm giữ DOM node (<code>inputRef.current.focus()</code>), lưu timer ID, lưu instance WebSocket hoặc cờ hủy AbortController.</li>
        <li><strong>CẤM KỴ:</strong> Không đọc hoặc ghi <code>ref.current</code> trong lúc render vì điều đó làm hỏng tính thuần khiết và gây lỗi trong chế độ đồng thời (Concurrent React).</li>
      </ul>

      <h3>2. So sánh đối đầu: React.memo vs useMemo vs useCallback (Slide 25 - 26)</h3>
      <table class="concept-table">
        <thead>
          <tr><th>API</th><th>Đối tượng được Cache</th><th>Mục đích sử dụng</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code>React.memo(Component)</code></td>
            <td>Kết quả render Virtual DOM của component</td>
            <td>Bỏ qua lần render của component con nếu props truyền vào không thay đổi.</td>
          </tr>
          <tr>
            <td><code>useMemo(() =&gt; fn(), deps)</code></td>
            <td>Kết quả giá trị đã tính toán</td>
            <td>Cache một phép tính nặng (lọc mảng 10.000 items) giữa các lần render.</td>
          </tr>
          <tr>
            <td><code>useCallback(fn, deps)</code></td>
            <td>Địa chỉ tham chiếu của hàm (Function reference)</td>
            <td>Tránh tạo lại hàm mới ở mỗi lần render khi truyền hàm đó xuống component con được bọc bởi React.memo.</td>
          </tr>
        </tbody>
      </table>

      <h3>3. Trì hoãn hiển thị với useDeferredValue (Slide 27)</h3>
      <p>Khi người dùng gõ vào ô tìm kiếm, ta muốn ô input phản hồi lập tức (60fps), nhưng danh sách lọc hàng ngàn sản phẩm bên dưới có thể hiển thị sau một chút:</p>
      <div class="code-block-wrap">
        <div class="code-header"><span>DeferredSearch.jsx</span></div>
        <pre class="code-body"><code><span class="code-keyword">const</span> [query, setQuery] = <span class="code-fn">useState</span>(<span class="code-str">''</span>);
<span class="code-keyword">const</span> deferredQuery = <span class="code-fn">useDeferredValue</span>(query); <span class="code-comment">// Tụt lại phía sau trong lúc render nặng</span>

<span class="code-keyword">return</span> (
  &lt;&gt;
    &lt;<span class="code-fn">input</span> value={query} onChange={e =&gt; <span class="code-fn">setQuery</span>(e.target.value)} /&gt;
    &lt;<span class="code-fn">HeavyList</span> filter={deferredQuery} /&gt;
  &lt;/&gt;
);</code></pre>
      </div>
    `,
    simulator: {
      title: "Mô phỏng: useRef (Không Re-render) vs useState (Gây Re-render)",
      description: "Thử bấm tăng Ref và tăng State để thấy số lần Re-render của Component thay đổi như thế nào:",
      buttons: [
        { id: "sim4-ref-btn", text: "📝 Tăng ref.current (+1)", action: "incrementRef" },
        { id: "sim4-state-btn", text: "🔄 Tăng state count (+1)", action: "incrementState" },
        { id: "sim4-reset-btn", text: "♻️ Reset", action: "resetSim4" }
      ],
      initOutput: "Component Render Count: 1 | state.count: 0 | ref.current: 0"
    },
    flashcards: [
      {
        tag: "useRef",
        prompt: "Sự khác biệt căn bản giữa việc cập nhật state qua useState và cập nhật ref.current qua useRef là gì?",
        answer: "Cập nhật state yêu cầu React lên lịch re-render component và cập nhật DOM. Cập nhật ref.current chỉ đơn thuần thay đổi giá trị thuộc tính trong đối tượng JavaScript trong bộ nhớ và HOÀN TOÀN KHÔNG gây re-render.",
        hint: "Xem Slide 24"
      },
      {
        tag: "Tối ưu hóa",
        prompt: "useCallback(fn, deps) thực chất trả về cái gì và dùng trong ngữ cảnh nào hiệu quả nhất?",
        answer: "Nó trả về chính hàm fn đó nhưng giữ nguyên tham chiếu bộ nhớ (memory reference) qua các lần render nếu deps không đổi. Hiệu quả nhất khi truyền callback này làm prop cho component con đã được bọc bằng React.memo.",
        hint: "Xem Slide 26"
      }
    ],
    quiz: {
      question: "Điều nào sau đây là ĐÚNG khi nói về hook useMemo trong React (Slide 25)?",
      options: [
        "A. useMemo dùng để thực thi các side effect như fetch API hoặc thay đổi DOM.",
        "B. useMemo là cơ chế bảo đảm tính đúng của chương trình, không phải để tối ưu hiệu năng.",
        "C. useMemo cache kết quả tính toán giữa các lần render và chỉ tính lại khi dependencies thay đổi; hàm tính phải thuần khiết.",
        "D. useMemo thay thế hoàn toàn cho useState khi cần lưu trữ dữ liệu người dùng nhập."
      ],
      correctIndex: 2,
      feedback: {
        correct: "Chính xác! Theo Slide 25, useMemo cache kết quả phép tính, chỉ tính lại khi deps đổi, hàm tính phải pure và chỉ nên dùng cho tối ưu hiệu năng.",
        wrong: "Chưa đúng. Theo Slide 25, useMemo không dùng cho side effect và không thay thế state; mục đích chính là cache kết quả tính toán nặng."
      }
    }
  },

  {
    id: 5,
    badge: "Bài 5",
    title: "Triết Lý Component Thuần Khiết Và 'Vũ Khí' React.StrictMode",
    subtitle: "Tại sao Component phải là Pure Function và cơ chế Double-Render phát hiện lỗi của StrictMode.",
    slideRef: "Slide 31 - 36",
    estTime: "8 phút đọc",
    difficulty: "🟨 Trung bình",
    categoryId: 3,
    objectives: [
      "Nắm vững 3 tiêu chí của một Pure Function trong React: Same Input → Same Output, không mutation biến ngoài, không side effect trong render (Slide 31).",
      "Phân tích lỗi kinh điển 'let guest = 0; guest++' gây sai lệch khi re-render (Slide 32-33).",
      "Phân biệt tính thuần khiết của Event Handlers so với Render Phase (Slide 34).",
      "Hiểu rõ tại sao React.StrictMode cố tình render 2 lần trong môi trường Development (Slide 36)."
    ],
    socratic: {
      dialogue: "Nếu một chiếc máy bán nước ngọt nhận vào 10.000đ và một nút bấm 'Nước cam', nhưng thỉnh thoảng nó lại nhả ra lon 'Bò húc' chỉ vì một người khách đứng trước đó đã vỗ tay, bạn có tin tưởng chiếc máy đó không? - Tuyệt đối không, cái máy đó bị mát dây rồi! - Đúng vậy! Trong React, component là một công thức pha chế. Cùng props truyền vào thì phải luôn trả ra cùng một ly nước JSX. Nếu trong lúc pha chế, bạn tiện tay lấy trộm một thìa đường từ chiếc lọ đặt bên ngoài đường phố (biến toàn cục), món nước của bạn sẽ phụ thuộc vào việc ngoài phố có ai vừa mở nắp lọ hay không!",
      reflection: "Tại sao Event Handler lại ĐƯỢC PHÉP không thuần khiết, trong khi Component Body lại BẮT BUỘC phải thuần khiết?"
    },
    contentHtml: `
      <h3>1. Định nghĩa Component thuần khiết (Pure Component) (Slide 31)</h3>
      <p>Component trong React hiện đại được định nghĩa là một hàm JavaScript. Một hàm được xem là <strong>Pure</strong> khi:</p>
      <ul>
        <li><strong>Cùng Input → Luôn cùng Output:</strong> Nhận cùng <code>props</code>, <code>state</code> và <code>context</code> thì luôn sinh ra cùng cấu trúc JSX.</li>
        <li><strong>Không đột biến dữ liệu bên ngoài:</strong> Không bao giờ sửa đổi biến hoặc object đã tồn tại trước khi hàm được gọi.</li>
        <li><strong>Không tạo Side Effect trong lúc Render:</strong> Không gọi API, không sửa DOM thật trong thân hàm.</li>
      </ul>

      <h3>2. Lỗi đột biến biến ngoài phạm vi (Slide 33)</h3>
      <div class="code-block-wrap">
        <div class="code-header"><span>ImpureCup.jsx — Vấn đề nghiêm trọng khi sửa biến ngoài</span></div>
        <pre class="code-body"><code><span class="code-comment">// ❌ SAI TRẦM TRỌNG: Biến toàn cục nằm ngoài Component</span>
<span class="code-keyword">let</span> guest = 0;

<span class="code-keyword">function</span> <span class="code-fn">Cup</span>() {
  guest = guest + 1; <span class="code-comment">// Đột biến biến bên ngoài trong lúc render!</span>
  <span class="code-keyword">return</span> &lt;<span class="code-fn">h2</span>&gt;Tách trà cho khách #{guest}&lt;/<span class="code-fn">h2</span>&gt;;
}

<span class="code-keyword">export</span> <span class="code-keyword">default</span> <span class="code-keyword">function</span> <span class="code-fn">TeaSet</span>() {
  <span class="code-keyword">return</span> (
    &lt;&gt;
      &lt;<span class="code-fn">Cup</span> /&gt; <span class="code-comment">// Dự kiến: #1</span>
      &lt;<span class="code-fn">Cup</span> /&gt; <span class="code-comment">// Dự kiến: #2</span>
      &lt;<span class="code-fn">Cup</span> /&gt; <span class="code-comment">// Dự kiến: #3</span>
    &lt;/&gt;
  );
}</code></pre>
      </div>
      <p>Nếu React gọi lại <code>TeaSet</code> một lần nữa (hoặc khi bật StrictMode), số khách sẽ không phải là 1, 2, 3 nữa mà nhảy vọt thành <strong>4, 5, 6</strong>! Giao diện trở nên hoàn toàn bất định và không thể đoán trước.</p>

      <h3>3. Event Handler có cần thuần khiết không? (Slide 34)</h3>
      <p><strong>KHÔNG!</strong> Event handler chạy khi người dùng tương tác (click chuột, submit form). Chúng hoàn toàn ĐƯỢC PHÉP chứa side effects: cập nhật state, gọi API, ghi file hay chuyển hướng trang.</p>

      <h3>4. Cơ chế hoạt động của React.StrictMode (Slide 36)</h3>
      <p>StrictMode chỉ hoạt động trong môi trường <strong>Development</strong> (hoàn toàn tự tắt trên Production). Nó kích hoạt cơ chế:</p>
      <ul>
        <li><strong>Render component 2 lần (Double Render):</strong> Giúp bạn nhận ra ngay các component bị impure (như biến <code>guest</code> nhảy số gấp đôi).</li>
        <li><strong>Chạy chu kỳ Setup → Cleanup → Setup của useEffect:</strong> Đảm bảo bạn không quên viết hàm cleanup cho timer hoặc socket.</li>
      </ul>
    `,
    simulator: {
      title: "Mô phỏng: Lỗi Impure Cup & Bật / Tắt React.StrictMode (Slide 33, 36)",
      description: "Thử chạy component Cup khi có và không có StrictMode để thấy biến ngoài bị nhân đôi bất thường:",
      buttons: [
        { id: "sim5-render-normal-btn", text: "🍵 Render Bình Thường (1 lần)", action: "renderCupNormal" },
        { id: "sim5-render-strict-btn", text: "🛡️ Render với StrictMode (2 lần test)", action: "renderCupStrict" },
        { id: "sim5-reset-btn", text: "♻️ Reset khách", action: "resetSim5" }
      ],
      initOutput: "Khởi tạo ban đầu: guest = 0"
    },
    flashcards: [
      {
        tag: "Pure Component",
        prompt: "Ba điều kiện bắt buộc để một React Component được coi là một hàm thuần khiết (Pure Function) là gì?",
        answer: "1) Cùng input (props, state, context) luôn cho cùng output JSX; 2) Không thay đổi dữ liệu đã tồn tại bên ngoài phạm vi của nó; 3) Không tạo side effect trong quá trình thực thi render.",
        hint: "Xem Slide 31"
      },
      {
        tag: "StrictMode",
        prompt: "Tại sao trong môi trường phát triển (Dev), useEffect lại chạy 2 lần khi component vừa xuất hiện?",
        answer: "Do React.StrictMode cố tình chạy một chu kỳ kiểm tra: Mount (setup) -> Unmount (cleanup) -> Mount (setup) để kiểm tra xem lập trình viên đã viết hàm dọn dẹp (cleanup) đầy đủ và chính xác hay chưa.",
        hint: "Xem Slide 36"
      }
    ],
    quiz: {
      question: "Vì sao việc sử dụng `new Date()` hoặc `Math.random()` trực tiếp trong thân hàm Render lại làm component trở nên impure (Slide 35)?",
      options: [
        "A. Vì React không hỗ trợ đối tượng Date trong cú pháp JSX.",
        "B. Vì chúng làm cho hàm component không tất định: Cùng một input nhưng mỗi lần gọi lại trả về kết quả UI khác nhau.",
        "C. Vì Math.random() làm chậm tốc độ render của trình duyệt đi 10 lần.",
        "D. Vì StrictMode sẽ tự động xóa các biến ngẫu nhiên khỏi bộ nhớ."
      ],
      correctIndex: 1,
      feedback: {
        correct: "Chính xác! Slide 35 chỉ rõ: new Date() hoặc Math.random() trả về giá trị thay đổi theo thời gian, vi phạm tính chất 'cùng input luôn cùng output' của pure function.",
        wrong: "Chưa đúng. Theo Slide 35, chúng làm mất tính tất định của component (không đảm bảo cùng input cho cùng output)."
      }
    }
  },

  {
    id: 6,
    badge: "Bài 6",
    title: "Side Effects Và Mô Hình Đồng Bộ Hóa Với Hook useEffect",
    subtitle: "Cánh cửa kết nối an toàn với thế giới bên ngoài và sự thật về chu kỳ dọn dẹp Cleanup.",
    slideRef: "Slide 37 - 43",
    estTime: "10 phút đọc",
    difficulty: "🟨 Trung bình",
    categoryId: 4,
    objectives: [
      "Định nghĩa chuẩn xác về Side Effect: những gì tương tác với 'thế giới bên ngoài' không phục vụ tính JSX (Slide 37-38).",
      "Nắm vững Mô hình đồng bộ hóa 3 câu hỏi của useEffect (Slide 40-41).",
      "Hiểu rõ chu kỳ Cleanup: Dọn dẹp KHÔNG CHỈ CHẠY KHI UNMOUNT mà chạy trước mỗi lần tái đồng bộ (Slide 42-43).",
      "Sử dụng AbortController trong hàm Cleanup để ngăn chặn rò rỉ bộ nhớ (Slide 43)."
    ],
    socratic: {
      dialogue: "Nếu bạn tham gia một kênh bộ đàm với một người bạn ở tần số 101.5 MHz, khi người bạn bảo chuyển sang tần số 104.0 MHz, bạn sẽ làm gì? - Tôi phải tắt kênh 101.5 đi rồi mới bấm sang 104.0! - Điều gì xảy ra nếu bạn không tắt kênh cũ mà mở luôn kênh mới? - Tai tôi sẽ bị điếc vì nghe hai kênh nói đè lên nhau cùng một lúc! - Thật tuyệt vời! Hàm Cleanup trong useEffect chính là động tác tắt kênh cũ trước khi bật kênh mới. Rất nhiều người tưởng rằng chỉ khi vứt chiếc bộ đàm đi (Unmount) thì mới cần tắt. Nhưng thực tế, mỗi khi tần số (dependencies) thay đổi, bạn phải tắt kênh trước đó ngay lập tức!",
      reflection: "Nếu useEffect không có mảng dependency (hoặc truyền sai dependency), hệ thống bên ngoài sẽ bị ảnh hưởng như thế nào?"
    },
    contentHtml: `
      <h3>1. Side Effect là gì? (Slide 37 - 38)</h3>
      <p><strong>Side Effect</strong> là bất kỳ logic nào tương tác với hệ thống ngoài phạm vi tính toán JSX của React:</p>
      <ul>
        <li>Gửi HTTP request (Fetch API).</li>
        <li>Tạo timer (<code>setTimeout</code>, <code>setInterval</code>).</li>
        <li>Ghi <code>localStorage</code>, sửa <code>document.title</code>.</li>
        <li>Lắng nghe sự kiện (<code>window.addEventListener('resize', ...)</code>).</li>
        <li>Kết nối WebSocket hoặc Chat Room server.</li>
      </ul>

      <h3>2. Mô hình đồng bộ hóa 3 câu hỏi (Slide 40 - 41)</h3>
      <p>Một Effect hoàn chỉnh trả lời trọn vẹn 3 câu hỏi sống còn:</p>
      <ol>
        <li><strong>Hệ thống ngoài nào cần đồng bộ?</strong> (Ví dụ: WebSocket kết nối phòng chat).</li>
        <li><strong>Setup như thế nào với props/state hiện tại?</strong> (Gọi <code>connection.connect()</code>).</li>
        <li><strong>Cleanup như thế nào khi dữ liệu đổi hoặc component biến mất?</strong> (Gọi <code>connection.disconnect()</code>).</li>
      </ol>

      <h3>3. Sự thật: Cleanup không chỉ dành cho Unmount! (Slide 42 - 43)</h3>
      <div class="code-block-wrap">
        <div class="code-header"><span>RoomConnection.jsx — Chu kỳ Cleanup</span></div>
        <pre class="code-body"><code><span class="code-keyword">useEffect</span>(() =&gt; {
  <span class="code-keyword">const</span> conn = <span class="code-fn">createConnection</span>(serverUrl, roomId);
  conn.<span class="code-fn">connect</span>(); <span class="code-comment">// Bước 1: Setup</span>

  <span class="code-keyword">return</span> () =&gt; {
    conn.<span class="code-fn">disconnect</span>(); <span class="code-comment">// Bước 2: Cleanup!</span>
  };
}, [serverUrl, roomId]);</code></pre>
      </div>
      <p><strong>Quy trình thực thi khi <code>roomId</code> đổi từ 'general' sang 'vip':</strong></p>
      <ol>
        <li>Component re-render với <code>roomId = 'vip'</code>.</li>
        <li>Trình duyệt vẽ lại UI.</li>
        <li>React chạy hàm <strong>Cleanup của effect cũ</strong> (ngắt kết nối phòng 'general').</li>
        <li>React chạy hàm <strong>Setup của effect mới</strong> (kết nối vào phòng 'vip').</li>
      </ol>
      <p>Nhờ cơ chế này, bạn không bao giờ bị rò rỉ hai kết nối chạy ngầm cùng lúc!</p>
    `,
    simulator: {
      title: "Mô phỏng: Chu Kỳ Setup & Cleanup Của useEffect (Slide 41-43)",
      description: "Quan sát trực tiếp nhật ký runtime khi chuyển Room: Cleanup phòng cũ chạy TRƯỚC Setup phòng mới:",
      buttons: [
        { id: "sim6-switch-vip-btn", text: "🚪 Đổi sang Room 'VIP'", action: "switchRoomVip" },
        { id: "sim6-switch-gen-btn", text: "🚪 Đổi sang Room 'General'", action: "switchRoomGen" },
        { id: "sim6-unmount-btn", text: "❌ Giả lập Unmount Component", action: "unmountRoomSim" }
      ],
      initOutput: "[Setup]: Đã kết nối thành công tới Room 'General'"
    },
    flashcards: [
      {
        tag: "useEffect",
        prompt: "Tại sao nói useEffect là một mô hình đồng bộ hóa (Synchronization) chứ không đơn thuần là lifecycle hook?",
        answer: "Vì nó giúp đồng bộ trạng thái của hệ thống bên ngoài (network, DOM, timer) tương ứng với các giá trị props và state hiện tại của component theo chu kỳ Setup -> Cleanup liên tục.",
        hint: "Xem Slide 40 - 41"
      },
      {
        tag: "Cleanup",
        prompt: "Hàm cleanup trả về trong useEffect chạy vào những thời điểm nào?",
        answer: "Chạy vào 2 thời điểm: 1) Ngay trước khi effect mới được kích hoạt (khi dependencies thay đổi); và 2) Khi component bị gỡ bỏ hoàn toàn khỏi cây UI (Unmount).",
        hint: "Xem Slide 42 - 43"
      }
    ],
    quiz: {
      question: "Điều gì sẽ xảy ra nếu ta đăng ký sự kiện `window.addEventListener('resize', handler)` trong useEffect mà KHÔNG trả về hàm cleanup (Slide 39, 42)?",
      options: [
        "A. React tự động phát hiện và xóa event listener khi re-render.",
        "B. Trình duyệt sẽ crash ngay lập tức vì hết bộ nhớ RAM.",
        "C. Mỗi lần component re-render, một listener mới lại được thêm vào, gây rò rỉ bộ nhớ (Memory Leak) và chạy hàm handler nhiều lần.",
        "D. Sự kiện resize chỉ hoạt động được đúng 1 lần đầu tiên."
      ],
      correctIndex: 2,
      feedback: {
        correct: "Chính xác! Nếu thiếu hàm cleanup removeEventListener, mỗi lần effect chạy lại sẽ tạo thêm một listener mới, dẫn đến rò rỉ bộ nhớ nghiêm trọng.",
        wrong: "Chưa đúng. Thiếu cleanup sẽ khiến event listener bị nhân bản qua mỗi lần render gây rò rỉ bộ nhớ và thực thi trùng lặp."
      }
    }
  },

  {
    id: 7,
    badge: "Bài 7",
    title: "Xử Lý Bất Đồng Bộ Trong Production: Race Conditions Và UI States",
    subtitle: "Kỹ thuật dùng AbortController chống sai lệch dữ liệu mạng và quy chuẩn trạng thái UI.",
    slideRef: "Slide 42 - 43, 46",
    estTime: "10 phút đọc",
    difficulty: "🟥 Khó",
    categoryId: 4,
    objectives: [
      "Hiểu rõ hiểm họa Race Condition khi người dùng bấm chuyển tab hoặc gõ ô tìm kiếm liên tục (Slide 43).",
      "Triển khai triệt để AbortController trong hàm Cleanup để tự động hủy in-flight request (Slide 43).",
      "Nắm vững Quy tắc vàng về Loading State: Chỉ hiện spinner khi CHƯA có dữ liệu (react-ui-patterns).",
      "Chuẩn hóa phân cấp thông báo lỗi và ngăn chặn double-submit trên nút bấm."
    ],
    socratic: {
      dialogue: "Hãy tưởng tượng bạn gọi điện cho hai người thợ chuyển phát nhanh: 'Người A, đi lấy tài liệu năm 2024 cho tôi' (quãng đường 20km). Sau đó 1 phút, bạn đổi ý và gọi 'Người B, đi lấy tài liệu năm 2026 ngay gần nhà' (quãng đường 1km). Người B mang tài liệu 2026 về bàn làm việc của bạn sau 5 phút. Bạn đang nghiên cứu vui vẻ thì 30 phút sau, người A bước vào và đặt tập tài liệu 2024 đè lên bàn của bạn! Bạn sẽ xem tài liệu của năm nào? - Bị đè lên thì tôi sẽ nhìn thấy tài liệu 2024 cũ rích mất rồi! - Chính xác! Đó chính là Race Condition mạng! Khi bạn đổi sang tab mới (User B), request cũ của User A vẫn đang bay trên mạng và có thể về sau cùng, xóa sạch dữ liệu của User B!",
      reflection: "Làm thế nào để người giao hàng A biết rằng họ cần hủy nhiệm vụ ngay khi bạn quyết định gọi cho người B?"
    },
    contentHtml: `
      <h3>1. Race Condition khi Fetch dữ liệu (Slide 43)</h3>
      <p>Kịch bản xảy ra lỗi phổ biến nhất trong các ứng dụng web:</p>
      <ol>
        <li>Người dùng chọn xem <strong>User A</strong> → Gửi Request A (mạng chậm, mất 2000ms).</li>
        <li>Người dùng đổi ý chọn xem <strong>User B</strong> → Gửi Request B (mạng nhanh, mất 300ms).</li>
        <li>Request B về trước → Màn hình hiển thị đúng thông tin User B.</li>
        <li>1.7 giây sau, Request A mới về tới → Code vô tình ghi đè dữ liệu User A lên màn hình, trong khi dropdown bên trên vẫn ghi là User B!</li>
      </ol>

      <h3>2. Giải pháp chuẩn sản xuất: AbortController (frontend-api-integration-patterns)</h3>
      <div class="code-block-wrap">
        <div class="code-header"><span>FetchWithAbort.jsx — Triệt tiêu hoàn toàn Race Condition</span></div>
        <pre class="code-body"><code><span class="code-keyword">useEffect</span>(() =&gt; {
  <span class="code-comment">// Khởi tạo controller hủy request</span>
  <span class="code-keyword">const</span> controller = <span class="code-keyword">new</span> <span class="code-fn">AbortController</span>();

  <span class="code-keyword">async</span> <span class="code-keyword">function</span> <span class="code-fn">loadData</span>() {
    <span class="code-keyword">try</span> {
      <span class="code-fn">setLoading</span>(<span class="code-keyword">true</span>);
      <span class="code-keyword">const</span> res = <span class="code-keyword">await</span> <span class="code-fn">fetch</span>(<span class="code-str">\`https://reqres.in/api/users/\${userId}\`</span>, {
        signal: controller.signal <span class="code-comment">// Truyền tín hiệu hủy vào fetch!</span>
      });
      <span class="code-keyword">const</span> data = <span class="code-keyword">await</span> res.<span class="code-fn">json</span>();
      <span class="code-fn">setUser</span>(data.data);
    } <span class="code-keyword">catch</span> (err) {
      <span class="code-keyword">if</span> (err.name === <span class="code-str">'AbortError'</span>) {
        <span class="code-comment">// Request bị hủy chủ động khi userId đổi -&gt; BỎ QUA, KHÔNG BÁO LỖI!</span>
        <span class="code-keyword">return</span>;
      }
      <span class="code-fn">setError</span>(err.message);
    } <span class="code-keyword">finally</span> {
      <span class="code-fn">setLoading</span>(<span class="code-keyword">false</span>);
    }
  }

  <span class="code-fn">loadData</span>();

  <span class="code-comment">// CLEANUP: Hủy ngay request đang bay nếu userId đổi hoặc unmount!</span>
  <span class="code-keyword">return</span> () =&gt; controller.<span class="code-fn">abort</span>();
}, [userId]);</code></pre>
      </div>

      <h3>3. Bộ quy chuẩn UI State (react-ui-patterns)</h3>
      <ul>
        <li><strong>Quy tắc vàng về Loading:</strong> Chỉ hiển thị spinner / skeleton khi <em>chưa có dữ liệu để hiển thị</em>. Không hiển thị spinner chớp nháy toàn màn hình khi đang fetch ngầm dữ liệu làm mới.</li>
        <li><strong>Phân cấp thông báo lỗi:</strong> Tuyệt đối không nuốt chửng lỗi (<code>catch(e){}</code>). Phân tầng: Inline (lỗi form), Banner/Toast kèm nút Retry (lỗi mạng), Full screen (lỗi sập trang).</li>
        <li><strong>Trạng thái nút bấm:</strong> Luôn <code>disabled={isSubmitting}</code> khi đang gửi request để chống người dùng click nhiều lần (double submit).</li>
      </ul>
    `,
    simulator: {
      title: "Mô phỏng: Kiểm Thử Race Condition Thực Nghiệm",
      description: "Thử phát nhanh 2 Request: Request A (chậm 1200ms) rồi ngay lập tức phát Request B (nhanh 300ms) khi có và không có AbortController:",
      buttons: [
        { id: "sim7-no-abort-btn", text: "⚠️ Test KHÔNG DÙNG Abort (Lỗi ghi đè)", action: "testRaceWithoutAbort" },
        { id: "sim7-with-abort-btn", text: "🛡️ Test CÓ DÙNG AbortController (An toàn)", action: "testRaceWithAbort" }
      ],
      initOutput: "Sẵn sàng thử nghiệm Race Condition trên mạng mô phỏng."
    },
    flashcards: [
      {
        tag: "Race Condition",
        prompt: "Tại sao kỹ thuật AbortController lại giải quyết được triệt để vấn đề Race Condition khi gọi API trong React?",
        answer: "Bởi vì khi dependency thay đổi, hàm cleanup của effect trước lập tức gọi controller.abort(), hủy ngay lập tức request cũ trên đường truyền mạng, ngăn chặn phản hồi cũ ghi đè lên dữ liệu mới.",
        hint: "Xem Slide 43"
      },
      {
        tag: "UI Patterns",
        prompt: "Quy tắc vàng của React UI Patterns về việc hiển thị trạng thái Loading là gì?",
        answer: "Chỉ hiển thị loading indicator khi trong bộ nhớ hoàn toàn chưa có dữ liệu nào để hiển thị. Nếu đã có dữ liệu cũ và đang fetch cập nhật, hãy giữ dữ liệu cũ và hiện chỉ báo ngầm để tránh giật giao diện.",
        hint: "Xem react-ui-patterns"
      }
    ],
    quiz: {
      question: "Khi bắt lỗi trong khối catch của một fetch request có sử dụng AbortController, đoạn code nào sau đây là CHUẨN XÁC NHẤT?",
      options: [
        "A. catch (err) { alert(err.message); } // Luôn hiển thị cho người dùng",
        "B. catch (err) { if (err.name === 'AbortError') return; setError(err.message); }",
        "C. catch (err) { } // Nuốt lỗi hoàn toàn không làm gì",
        "D. catch (err) { throw err; } // Ném lỗi làm sập toàn bộ ứng dụng"
      ],
      correctIndex: 1,
      feedback: {
        correct: "Chính xác! Lỗi 'AbortError' sinh ra do ta chủ động hủy request cũ khi người dùng thao tác mới, không phải lỗi mạng thật nên bắt buộc phải bỏ qua trong UI.",
        wrong: "Chưa đúng. Đáp án B là chính xác: Bắt buộc phải kiểm tra if (err.name === 'AbortError') return để không hiển thị thông báo lỗi giả tạo cho người dùng."
      }
    }
  },

  {
    id: 8,
    badge: "Bài 8",
    title: "Đo Đạc DOM Với useLayoutEffect & Ứng Dụng Thực Hành ReqRes API",
    subtitle: "Chống giật layout (Flicker) và tổng hợp giải bài tập Slide 46 với tìm kiếm, phân trang.",
    slideRef: "Slide 44 - 46",
    estTime: "10 phút đọc",
    difficulty: "🟨 Trung bình",
    categoryId: 4,
    objectives: [
      "So sánh chi tiết vị trí thực thi của useEffect vs useLayoutEffect trên trục thời gian trình duyệt (Slide 44-45).",
      "Biết khi nào BẮT BUỘC dùng useLayoutEffect: đo đạc DOM thật để định vị Tooltip/Popover chống giật nhấp nháy (Slide 44).",
      "Giải bài tập Slide 46: Xây dựng ứng dụng khai thác dữ liệu từ https://reqres.in có hỗ trợ tìm kiếm và phân trang.",
      "Tích hợp tư duy sản xuất: Debounce 400ms, Skeleton Loader, Empty State và AbortController."
    ],
    socratic: {
      dialogue: "Nếu bạn muốn dán một tấm biển chỉ dẫn ngay sát phía trên đầu của một bức tượng trong phòng trưng bày nghệ thuật, bạn nên làm khi nào? Trước khi mở cửa cho khách tham quan vào xem, hay để khách vào đứng ngắm nhìn bức tượng rồi bạn mới mang thước dây ra đo và dán biển? - Đương nhiên phải đo đạc và dán xong xuôi trước khi mở cửa! Nếu để khách nhìn thấy rồi mới dán, khách sẽ thấy tấm biển nhảy lung tung! - Chính xác! useLayoutEffect chạy đồng bộ ngay sau khi DOM được gắn nhưng TRƯỚC KHI trình duyệt mở cửa (Browser Paint) cho người dùng nhìn thấy. Nó dùng để đo đạc chiều cao, bề rộng của phần tử để định vị chính xác trước khi khung hình đầu tiên lộ diện!",
      reflection: "Nếu useLayoutEffect giúp chống giật nhấp nháy tốt như vậy, tại sao React lại khuyên dùng useEffect cho 95% trường hợp?"
    },
    contentHtml: `
      <h3>1. useEffect vs useLayoutEffect (Slide 44 - 45)</h3>
      <table class="concept-table">
        <thead>
          <tr><th>Tiêu chí</th><th>useEffect</th><th>useLayoutEffect</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Thời điểm chạy</strong></td>
            <td>Bất đồng bộ SAU KHI trình duyệt đã vẽ giao diện (Browser Paint).</td>
            <td>Đồng bộ NGAY SAU commit DOM thật nhưng TRƯỚC KHI trình duyệt vẽ.</td>
          </tr>
          <tr>
            <td><strong>Tác động giao diện</strong></td>
            <td>Không chặn luồng vẽ (Non-blocking), giao diện luôn mượt mà.</td>
            <td><strong>Chặn luồng vẽ (Blocks paint):</strong> Trình duyệt phải chờ hàm chạy xong mới vẽ.</td>
          </tr>
          <tr>
            <td><strong>Trường hợp áp dụng</strong></td>
            <td>95% tác vụ: Fetch API, timer, lắng nghe socket, lưu storage.</td>
            <td>Đo kích thước DOM (<code>getBoundingClientRect</code>), định vị Tooltip / Popover.</td>
          </tr>
        </tbody>
      </table>

      <h3>2. Giải mã Bài tập thực hành Slide 46</h3>
      <p><em>"Với dữ liệu lấy được từ address: 'https://reqres.in' sử dụng ReactJS để xây dựng ứng dụng web lấy dữ liệu có hỗ trợ tìm kiếm và phân trang."</em></p>
      <p>Một giải pháp đẳng cấp cần hội tụ đủ các tiêu chuẩn kỹ thuật:</p>
      <ul>
        <li><strong>Tìm kiếm Debounced:</strong> Đợi người dùng dừng gõ 400ms mới kích hoạt tìm kiếm, tránh bắn hàng chục request rác lên server.</li>
        <li><strong>Phân trang (Pagination):</strong> Gọi <code>/api/users?page=1</code> và <code>/api/users?page=2</code> mượt mà.</li>
        <li><strong>Chống giật với Skeleton:</strong> Hiển thị khung xương xám nhấp nháy nhẹ nhàng trong khi chờ dữ liệu.</li>
        <li><strong>Tự động hủy với AbortController:</strong> Khi bấm chuyển trang nhanh, request trang cũ bị hủy tức thì!</li>
      </ul>
      <p>👉 <em>Bạn có thể trực tiếp trải nghiệm ứng dụng hoàn chỉnh này ngay tại tab <strong>"Lab ReqRes (Slide 46)"</strong> trên thanh điều hướng!</em></p>
    `,
    simulator: {
      title: "Mô phỏng: Đo DOM Trước Paint (useLayoutEffect) vs Sau Paint (useEffect)",
      description: "Xem mô phỏng việc định vị Tooltip: useEffect sẽ gây chớp nháy vị trí ban đầu (0,0), còn useLayoutEffect định vị mượt mà:",
      buttons: [
        { id: "sim8-effect-btn", text: "⚡ Test với useEffect (Giật vị trí)", action: "testTooltipEffect" },
        { id: "sim8-layouteffect-btn", text: "🛡️ Test với useLayoutEffect (Mượt mà)", action: "testTooltipLayoutEffect" }
      ],
      initOutput: "Vị trí Tooltip hiện tại: Chưa kích hoạt"
    },
    flashcards: [
      {
        tag: "Layout Effect",
        prompt: "Khi nào thì BẮT BUỘC phải sử dụng useLayoutEffect thay vì useEffect thông thường?",
        answer: "Khi cần đo đạc kích thước thực tế của DOM (chiều cao, tọa độ getBoundingClientRect) để căn chỉnh lại vị trí phần tử (như Tooltip, Dropdown) trước khi người dùng nhìn thấy, nhằm triệt tiêu hiện tượng giật nhấp nháy giao diện (visual flicker).",
        hint: "Xem Slide 44 - 45"
      },
      {
        tag: "ReqRes API",
        prompt: "Trong bài tập Slide 46, tại sao cần kết hợp cả Debounce và AbortController cho chức năng tìm kiếm?",
        answer: "Debounce giúp giảm thiểu tần suất gửi request khi người dùng đang gõ liên tục. AbortController đảm bảo nếu có một request trễ nào đó vẫn đang bay, nó sẽ bị hủy bỏ ngay khi ký tự tiếp theo được kích hoạt.",
        hint: "Xem Slide 46"
      }
    ],
    quiz: {
      question: "Tại sao React KHUYẾN CÁO nên ưu tiên dùng useEffect cho phần lớn tác vụ và chỉ dùng useLayoutEffect khi thực sự cần thiết (Slide 44-45)?",
      options: [
        "A. Vì useLayoutEffect không hỗ trợ môi trường trình duyệt Chrome.",
        "B. Vì useLayoutEffect chạy đồng bộ và chặn đứng quá trình vẽ (paint) của trình duyệt; lạm dụng nó sẽ làm đơ giật giao diện người dùng.",
        "C. Vì useLayoutEffect không thể đọc được state của component.",
        "D. Vì useLayoutEffect bị xóa bỏ trong các phiên bản React tương lai."
      ],
      correctIndex: 1,
      feedback: {
        correct: "Chính xác! Slide 44 cảnh báo: useLayoutEffect chạy đồng bộ trước paint và có thể chặn quá trình vẽ của browser, làm giảm hiệu năng nếu không cẩn thận.",
        wrong: "Chưa đúng. Đáp án B là chính xác theo Slide 44: useLayoutEffect chặn đứng browser paint nên chỉ dùng khi bắt buộc phải đo layout."
      }
    }
  }
];

// ==========================================
// 2. DATA: EXAMPREP AI QUESTION BANK (15 ITEMS)
// ==========================================
const EXAM_QUESTIONS = [
  {
    id: "q1",
    diff: "easy",
    diffLabel: "🟩 Dễ",
    type: "Theory",
    title: "1. Bản chất và tính chất quan trọng nhất của Render Phase trong React là gì? [Slide 13]",
    answer: "Render Phase là giai đoạn React gọi hàm component để tính toán Virtual DOM và đối chiếu Diffing (Reconciliation). Tính chất sống còn: Phải tuyệt đối Thuần khiết (Pure) — không được chứa bất kỳ side effect nào vì có thể bị React gọi nhiều lần hoặc hủy bỏ trong Concurrent Mode.",
    keyTerm: "Pure Calculation",
    memoryHook: "Render = Lên kế hoạch vẽ (không được sờ vào hiện vật!)"
  },
  {
    id: "q2",
    diff: "easy",
    diffLabel: "🟩 Dễ",
    type: "Theory",
    title: "2. Nêu 2 quy tắc bất biến của React Hooks và giải thích lý do [Slide 19]",
    answer: "1) Chỉ gọi Hooks ở cấp cao nhất (Top-level), không đặt trong if, for, hàm lồng. 2) Chỉ gọi Hooks từ Function Component hoặc Custom Hook. Lý do: React quản lý state dựa hoàn toàn vào THỨ TỰ GỌI (call order) trong danh sách liên kết nội bộ.",
    keyTerm: "Call Order Invariant",
    memoryHook: "Hooks như hàng xếp hàng mua vé: không được nhảy cóc!"
  },
  {
    id: "q3",
    diff: "easy",
    diffLabel: "🟩 Dễ",
    type: "Theory",
    title: "3. Thế nào là một Pure Component trong React? [Slide 31]",
    answer: "Là component hoạt động như một hàm thuần khiết: Cùng input (props, state, context) luôn cho cùng output JSX; không đột biến biến hoặc đối tượng bên ngoài; và không sinh side effect trong lúc hàm đang chạy.",
    keyTerm: "Deterministic UI",
    memoryHook: "Cùng nguyên liệu -> Cùng một món ăn ngon!"
  },
  {
    id: "q4",
    diff: "easy",
    diffLabel: "🟩 Dễ",
    type: "Theory",
    title: "4. Cơ chế hoạt động của React.StrictMode trong môi trường Development [Slide 36]",
    answer: "StrictMode cố tình gọi render 2 lần (Double Render) và chạy chu kỳ Effect: Setup -> Cleanup -> Setup khi Mount để phát hiện code bị đột biến biến ngoài hoặc quên dọn dẹp cleanup. Tự động vô hiệu hóa trên Production.",
    keyTerm: "Double Render Check",
    memoryHook: "Tập dượt trước khi ra chiến trường thật!"
  },
  {
    id: "q5",
    diff: "easy",
    diffLabel: "🟩 Dễ",
    type: "Theory",
    title: "5. Lazy Initialization trong useState là gì và viết cú pháp mẫu? [Slide 20]",
    answer: "Là việc truyền một callback function vào useState(() => computeExpensiveValue()). Callback này chỉ chạy duy nhất 1 lần lúc component Mount, tránh lặp lại phép tính nặng hoặc đọc localStorage ở mỗi lần re-render.",
    keyTerm: "useState(() => init)",
    memoryHook: "Lười biếng có chọn lọc để tiết kiệm CPU!"
  },
  {
    id: "q6",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "Code Trace",
    title: "6. Đoạn mã setCount(count + 1) x 3 in ra giá trị gì? Giải thích cơ chế Snapshot [Slide 16]",
    answer: "Kết quả: count chỉ tăng thêm 1! Vì trong lần render hiện tại, count được đóng băng ở giá trị snapshot cũ (ví dụ 0). Cả 3 lệnh đều tương đương setCount(0 + 1). Muốn tăng 3 lần phải dùng updater function: setCount(c => c + 1).",
    keyTerm: "State Snapshot",
    memoryHook: "Bức ảnh chụp tĩnh không thể tự biến hình!"
  },
  {
    id: "q7",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "Comparison",
    title: "7. So sánh sự khác nhau về thời điểm chạy và ứng dụng giữa useEffect và useLayoutEffect [Slide 44-45]",
    answer: "useLayoutEffect chạy đồng bộ ngay sau commit DOM nhưng TRƯỚC paint của browser -> Dùng đo layout, căn chỉnh tooltip chống giật nhấp nháy, nhưng chặn vẽ. useEffect chạy bất đồng bộ SAU paint -> Dùng cho 95% side effects (API, timer, socket) để không chặn UI.",
    keyTerm: "Before Paint vs After Paint",
    memoryHook: "LayoutEffect dán biển trước khi mở cửa!"
  },
  {
    id: "q8",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "Architecture",
    title: "8. Tại sao việc thay đổi thuộc tính 'key' lại có thể reset toàn bộ state của component? [Slide 11]",
    answer: "key là định danh Identity của component trong cây reconciliation. Khi key đổi, React xác định đây là một thực thể hoàn toàn mới: React Unmount instance cũ (hủy toàn bộ state và chạy cleanup) và Mount instance mới với state ban đầu.",
    keyTerm: "Identity Shift",
    memoryHook: "Đổi chìa khóa = Đổi chủ căn nhà!"
  },
  {
    id: "q9",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "Patterns",
    title: "9. Phân biệt useMemo vs useCallback vs React.memo [Slide 25-26]",
    answer: "React.memo(Component): Cache kết quả render Virtual DOM của component con nếu props không đổi. useMemo(fn, deps): Cache kết quả tính toán của phép tính nặng. useCallback(fn, deps): Cache địa chỉ tham chiếu của hàm để tránh re-render component con.",
    keyTerm: "Memoization Trifecta",
    memoryHook: "memo bọc component, useMemo bọc giá trị, useCallback bọc hàm!"
  },
  {
    id: "q10",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "Lifecycle",
    title: "10. Tại sao hàm cleanup trong useEffect không chỉ chạy khi Unmount mà chạy trước mỗi lần re-run? [Slide 42-43]",
    answer: "Để dọn dẹp các tài nguyên tương ứng với props/state cũ trước khi mở kết nối mới. Ví dụ: khi roomId đổi từ 'A' sang 'B', React phải ngắt kết nối phòng 'A' trước khi kết nối phòng 'B', tránh rò rỉ hai kết nối chạy ngầm cùng lúc.",
    keyTerm: "Pre-synchronization Cleanup",
    memoryHook: "Tắt kênh bộ đàm cũ trước khi chuyển kênh mới!"
  },
  {
    id: "q11",
    diff: "medium",
    diffLabel: "🟨 Trung bình",
    type: "State",
    title: "11. Thế nào là State Colocation và lợi ích của nó? [Slide 22]",
    answer: "State Colocation là nguyên tắc đặt state ở vị trí gần nơi tiêu thụ nhất trong cây component. Lợi ích: Giảm thiểu phạm vi re-render của các component không liên quan, tăng tính độc lập của module và giảm phụ thuộc Context toàn cục.",
    keyTerm: "Colocate Near Usage",
    memoryHook: "Dùng ở đâu thì cất ở đó!"
  },
  {
    id: "q12",
    diff: "hard",
    diffLabel: "🟥 Khó",
    type: "Bug Fix",
    title: "12. Phân tích lỗi và sửa đoạn mã 'let guest = 0; guest = guest + 1' [Slide 33]",
    answer: "Lỗi: Biến guest nằm ngoài scope và bị đột biến trong render. Khi re-render hoặc chạy trong StrictMode, guest sẽ nhảy số gấp đôi, phá vỡ tính tất định. Sửa lại: Truyền guest qua props hoặc quản lý bằng useState cục bộ trong component cha.",
    keyTerm: "External Mutation Leak",
    memoryHook: "Không ăn vụng thức ăn ngoài hành lang!"
  },
  {
    id: "q13",
    diff: "hard",
    diffLabel: "🟥 Khó",
    type: "Coding",
    title: "13. Viết custom hook useFetchUser(userId) giải quyết triệt để Race Condition bằng AbortController [Slide 43]",
    answer: "useEffect(() => { const c = new AbortController(); fetch(`/api/user/${userId}`, { signal: c.signal }).then(r=>r.json()).then(setUser).catch(e => { if (e.name !== 'AbortError') setError(e.message); }); return () => c.abort(); }, [userId]);",
    keyTerm: "AbortController In-flight Cancellation",
    memoryHook: "Hủy thư cũ khi đã viết thư mới!"
  },
  {
    id: "q14",
    diff: "hard",
    diffLabel: "🟥 Khó",
    type: "Edge Case",
    title: "14. Tại sao React cấm đọc hoặc ghi ref.current trong Render Phase? [Slide 24]",
    answer: "Vì Render Phase phải thuần khiết và có thể bị gọi lại nhiều lần trong Concurrent Mode. Đọc/ghi ref.current trong render làm kết quả UI phụ thuộc vào lịch sử gọi hàm, gây sai lệch giữa Virtual DOM và DOM thật.",
    keyTerm: "No Ref in Render",
    memoryHook: "Đừng đọc sổ tay bí mật trong lúc chụp ảnh!"
  },
  {
    id: "q15",
    diff: "hard",
    diffLabel: "🟥 Khó",
    type: "Architecture",
    title: "15. Thiết kế kiến trúc hoàn chỉnh cho ứng dụng lấy dữ liệu ReqRes API có tìm kiếm và phân trang [Slide 46]",
    answer: "1) Debounced Search (400ms) để gom cụm thao tác gõ. 2) State máy trạng thái: status='idle'|'loading'|'success'|'error'. 3) AbortController hủy request bay dở khi đổi page hoặc search. 4) Loading Skeleton và Empty State thân thiện.",
    keyTerm: "Resilient API Architecture",
    memoryHook: "Chậm mà chắc, có lỗi có đường lui!"
  }
];

// ==========================================
// 3. APPLICATION STATE MANAGEMENT
// ==========================================
class AppState {
  constructor() {
    this.currentLessonId = 1;
    this.completedLessons = JSON.parse(localStorage.getItem("react_w06_completed") || "[]");
    this.quizAnswers = JSON.parse(localStorage.getItem("react_w06_quizzes") || "{}");
    this.theme = localStorage.getItem("react_w06_theme") || "light";
    this.activeTab = "lessons";
  }

  save() {
    localStorage.setItem("react_w06_completed", JSON.stringify(this.completedLessons));
    localStorage.setItem("react_w06_quizzes", JSON.stringify(this.quizAnswers));
    localStorage.setItem("react_w06_theme", this.theme);
  }

  toggleLessonComplete(id) {
    if (this.completedLessons.includes(id)) {
      this.completedLessons = this.completedLessons.filter(x => x !== id);
    } else {
      this.completedLessons.push(id);
    }
    this.save();
  }

  recordQuizAnswer(lessonId, isCorrect) {
    this.quizAnswers[lessonId] = isCorrect;
    if (isCorrect && !this.completedLessons.includes(lessonId)) {
      this.completedLessons.push(lessonId);
    }
    this.save();
  }
}

const state = new AppState();

// ==========================================
// 4. UI RENDERERS & EVENT HANDLERS
// ==========================================

function initApp() {
  applyTheme(state.theme);
  renderLessonSidebar();
  loadLesson(state.currentLessonId);
  renderExamQuestions("all");
  updateGlobalProgress();
  initReqResLab();
  setupEventListeners();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function updateGlobalProgress() {
  const total = LESSONS_DATA.length;
  const completed = state.completedLessons.length;
  const pct = Math.round((completed / total) * 100);

  const fill = document.getElementById("global-progress-bar");
  const text = document.getElementById("global-progress-text");
  if (fill) fill.style.width = `${pct}%`;
  if (text) text.textContent = `${pct}%`;

  // Update dashboard metrics
  const compRate = document.getElementById("metric-completion-rate");
  const quizAcc = document.getElementById("metric-quiz-accuracy");
  const readBand = document.getElementById("metric-readiness-band");
  if (compRate) compRate.textContent = `${pct}%`;

  const correctQuizzes = Object.values(state.quizAnswers).filter(Boolean).length;
  if (quizAcc) quizAcc.textContent = `${correctQuizzes}/${total}`;

  if (readBand) {
    if (pct >= 80) readBand.textContent = "Xuất Sắc (9.0 - 10)";
    else if (pct >= 50) readBand.textContent = "Khá Tốt (7.5 - 8.5)";
    else if (pct >= 20) readBand.textContent = "Đang Tăng Tốc (6.5 - 7.5)";
    else readBand.textContent = "Khởi Động";
  }

  // Topic bars
  updateTopicBars();
}

function updateTopicBars() {
  const catWeights = { 1: [1, 2], 2: [3, 4], 3: [5], 4: [6, 7, 8] };
  for (let catId = 1; catId <= 4; catId++) {
    const lessonIds = catWeights[catId] || [];
    const done = lessonIds.filter(id => state.completedLessons.includes(id)).length;
    const p = Math.round((done / lessonIds.length) * 100);
    const bar = document.getElementById(`prog-bar-cat-${catId}`);
    const txt = document.getElementById(`prog-cat-${catId}`);
    if (bar) bar.style.width = `${p}%`;
    if (txt) txt.textContent = `${p}%`;
  }
}

function renderLessonSidebar(filterQuery = "") {
  const container = document.getElementById("lesson-list-container");
  if (!container) return;

  const query = filterQuery.toLowerCase().trim();
  const filtered = LESSONS_DATA.filter(l => 
    l.title.toLowerCase().includes(query) ||
    l.subtitle.toLowerCase().includes(query) ||
    l.slideRef.toLowerCase().includes(query)
  );

  container.innerHTML = filtered.map(l => {
    const isCompleted = state.completedLessons.includes(l.id);
    const isActive = state.currentLessonId === l.id;
    return `
      <li class="lesson-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" data-lesson-id="${l.id}">
        <div class="lesson-item-top">
          <span class="lesson-item-badge">${l.badge}</span>
          <span class="lesson-item-status">${isCompleted ? '✓ Đã học' : '○ Chưa học'}</span>
        </div>
        <div class="lesson-item-title">${l.title}</div>
        <div class="lesson-item-meta">
          <span>${l.slideRef}</span>
          <span>•</span>
          <span>${l.estTime}</span>
        </div>
      </li>
    `;
  }).join("");

  container.querySelectorAll(".lesson-item").forEach(item => {
    item.addEventListener("click", () => {
      const id = parseInt(item.getAttribute("data-lesson-id"), 10);
      loadLesson(id);
      // Switch tab to lessons if on other tab
      switchTab("lessons");
    });
  });
}

function loadLesson(id) {
  const lesson = LESSONS_DATA.find(l => l.id === id);
  if (!lesson) return;

  state.currentLessonId = id;

  // Header meta
  document.getElementById("lesson-badge").textContent = lesson.badge;
  document.getElementById("lesson-slide-ref").textContent = lesson.slideRef;
  document.getElementById("lesson-est-time").textContent = `⏱️ ${lesson.estTime}`;
  document.getElementById("lesson-difficulty").textContent = lesson.difficulty;
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-subtitle").textContent = lesson.subtitle;
  document.getElementById("source-slide-text").textContent = `Tuần 06 — ${lesson.slideRef}`;

  // Objectives
  const objList = document.getElementById("lesson-objectives-list");
  objList.innerHTML = lesson.objectives.map(o => `<li>${o}</li>`).join("");

  // Socratic Box
  document.getElementById("socratic-dialogue-text").textContent = `"${lesson.socratic.dialogue}"`;
  document.getElementById("socratic-reflection-text").textContent = `Suy ngẫm: ${lesson.socratic.reflection}`;

  // Deep dive content
  document.getElementById("lesson-body-content").innerHTML = lesson.contentHtml;

  // Simulator setup
  setupLessonSimulator(lesson);

  // Flashcards setup
  renderFlashcards(lesson.flashcards);

  // Quiz setup
  renderQuiz(lesson);

  // Mark complete button state
  updateCompleteButtonState();

  // Highlight active in sidebar
  renderLessonSidebar(document.getElementById("lesson-search-input")?.value || "");

  // Scroll to top of lesson
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateCompleteButtonState() {
  const btn = document.getElementById("btn-mark-complete");
  if (!btn) return;
  const isDone = state.completedLessons.includes(state.currentLessonId);
  btn.textContent = isDone ? "✓ Đã hoàn thành (Bấm để hủy)" : "✓ Đánh dấu đã học xong";
  btn.className = isDone ? "btn btn-secondary" : "btn btn-primary";
}

function setupLessonSimulator(lesson) {
  const title = document.getElementById("simulator-title-text");
  const desc = document.getElementById("simulator-desc-text");
  const controls = document.getElementById("simulator-controls-container");
  const output = document.getElementById("simulator-output-box");

  if (!title || !desc || !controls || !output) return;

  title.textContent = lesson.simulator.title;
  desc.textContent = lesson.simulator.description;
  output.textContent = lesson.simulator.initOutput;

  controls.innerHTML = lesson.simulator.buttons.map(b => `
    <button class="btn btn-secondary" id="${b.id}" data-action="${b.action}">${b.text}</button>
  `).join("");

  controls.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => {
      const actionName = b.getAttribute("data-action");
      if (typeof window[actionName] === "function") {
        window[actionName](output);
      }
    });
  });
}

function renderFlashcards(cards) {
  const container = document.getElementById("flashcards-container");
  if (!container) return;

  container.innerHTML = cards.map((c, idx) => `
    <div class="flashcard" data-card-idx="${idx}" tabindex="0" role="button" aria-label="Thẻ ghi nhớ: ${c.prompt}">
      <div class="flashcard-inner">
        <div class="flashcard-front">
          <div class="flashcard-tag">${c.tag}</div>
          <div class="flashcard-prompt">${c.prompt}</div>
          <div class="flashcard-hint">💡 Bấm hoặc ấn phím để lật xem đáp án</div>
        </div>
        <div class="flashcard-back">
          <div class="flashcard-tag">Giải nghĩa cốt lõi</div>
          <div class="flashcard-answer">${c.answer}</div>
          <div class="flashcard-hint">(${c.hint})</div>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".flashcard").forEach(card => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("flipped");
      }
    });
  });
}

function renderQuiz(lesson) {
  const container = document.getElementById("quiz-container");
  if (!container) return;

  const q = lesson.quiz;
  const savedState = state.quizAnswers[lesson.id];

  container.innerHTML = `
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <div class="quiz-option ${savedState !== undefined ? (i === q.correctIndex ? 'correct' : 'locked') : ''}" data-idx="${i}">
          <span>${opt}</span>
        </div>
      `).join("")}
    </div>
    <div class="quiz-feedback ${savedState !== undefined ? (savedState ? 'show success' : 'show error') : ''}" id="quiz-feedback-box">
      ${savedState !== undefined ? (savedState ? q.feedback.correct : q.feedback.wrong) : ''}
    </div>
  `;

  if (savedState === undefined) {
    container.querySelectorAll(".quiz-option").forEach(opt => {
      opt.addEventListener("click", () => {
        const idx = parseInt(opt.getAttribute("data-idx"), 10);
        const isCorrect = idx === q.correctIndex;
        const feedbackBox = document.getElementById("quiz-feedback-box");

        // Lock all options
        container.querySelectorAll(".quiz-option").forEach((el, elIdx) => {
          el.classList.add("locked");
          if (elIdx === q.correctIndex) el.classList.add("correct");
          else if (elIdx === idx && !isCorrect) el.classList.add("wrong");
        });

        feedbackBox.textContent = isCorrect ? q.feedback.correct : q.feedback.wrong;
        feedbackBox.className = `quiz-feedback show ${isCorrect ? 'success' : 'error'}`;

        state.recordQuizAnswer(lesson.id, isCorrect);
        updateGlobalProgress();
        updateCompleteButtonState();
      });
    });
  }
}

function renderExamQuestions(filter = "all") {
  const container = document.getElementById("exam-questions-list");
  if (!container) return;

  const filtered = filter === "all" ? EXAM_QUESTIONS : EXAM_QUESTIONS.filter(q => q.diff === filter);

  container.innerHTML = filtered.map(q => `
    <article class="question-card">
      <div class="question-header">
        <h3 class="question-title">${q.title}</h3>
        <span class="difficulty-pill diff-${q.diff}">${q.diffLabel}</span>
      </div>
      <div class="answer-drawer">
        <p><strong>Đáp án chuẩn:</strong> ${q.answer}</p>
        <p style="margin-top: 0.5rem; color: var(--accent-color);">
          <strong>Từ khóa chấm điểm:</strong> <code>${q.keyTerm}</code> | <em>Ghi nhớ:</em> ${q.memoryHook}
        </p>
      </div>
    </article>
  `).join("");
}

function switchTab(tabName) {
  state.activeTab = tabName;

  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });

  const panes = {
    lessons: document.getElementById("section-lessons"),
    examprep: document.getElementById("section-examprep"),
    reqres: document.getElementById("section-reqres"),
    dashboard: document.getElementById("section-dashboard")
  };

  Object.keys(panes).forEach(k => {
    if (panes[k]) panes[k].style.display = (k === tabName ? "block" : "none");
  });

  // Sidebar visibility
  const sidebar = document.getElementById("main-sidebar");
  if (sidebar) {
    sidebar.style.display = tabName === "lessons" ? "flex" : "none";
  }

  // Adjust grid layout when sidebar hidden
  const wrapper = document.querySelector(".main-wrapper");
  if (wrapper) {
    wrapper.style.gridTemplateColumns = tabName === "lessons" ? "310px 1fr" : "1fr";
  }
}

function setupEventListeners() {
  // Tabs Navigation
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  document.getElementById("brand-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("lessons");
  });

  // Dark Mode Toggle
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
    state.save();
  });

  // Sidebar Search
  document.getElementById("lesson-search-input")?.addEventListener("input", (e) => {
    renderLessonSidebar(e.target.value);
  });

  // Next / Prev Lesson Buttons
  document.getElementById("btn-prev-lesson")?.addEventListener("click", () => {
    if (state.currentLessonId > 1) {
      loadLesson(state.currentLessonId - 1);
    }
  });

  document.getElementById("btn-next-lesson")?.addEventListener("click", () => {
    if (state.currentLessonId < LESSONS_DATA.length) {
      loadLesson(state.currentLessonId + 1);
    }
  });

  // Mark Complete Button
  document.getElementById("btn-mark-complete")?.addEventListener("click", () => {
    state.toggleLessonComplete(state.currentLessonId);
    updateCompleteButtonState();
    updateGlobalProgress();
    renderLessonSidebar(document.getElementById("lesson-search-input")?.value || "");
  });

  // ExamPrep Filter Buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderExamQuestions(btn.getAttribute("data-filter"));
    });
  });

  // View Knowledge Base link
  document.getElementById("btn-view-kb")?.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Cẩm nang tri thức đầy đủ đã được xuất ra file KNOWLEDGE_BASE.md trong thư mục dự án!");
  });
}

// ==========================================
// 5. INTERACTIVE SIMULATORS LOGIC (SANDBOX)
// ==========================================

// Simulator Lesson 1
let sim1Count = 0;
window.reRenderFunctionDemo = function(out) {
  sim1Count++;
  out.innerHTML = `
    [Re-render #${sim1Count}]: React gọi UserCard({ user: 'Alice', renderId: ${sim1Count} })<br>
    - Virtual DOM mới được tính toán trong Render Phase.<br>
    - Component Identity giữ nguyên tại node vị trí -> <strong>State nội bộ được bảo toàn (count = 0)</strong>!
  `;
};
window.resetSim1 = function(out) {
  sim1Count = 0;
  out.textContent = "Component <UserCard user='Alice' /> đã mount lần #1 (State nội bộ: count = 0)";
};

// Simulator Lesson 2
let sim2Count = 0;
window.runSnapshotBatch = function(out) {
  const currentSnapshot = sim2Count;
  // Mimics 3 setCount(count + 1)
  const req1 = currentSnapshot + 1;
  const req2 = currentSnapshot + 1;
  const req3 = currentSnapshot + 1;
  sim2Count = req3;
  out.innerHTML = `
    🔴 Đang chạy 3 lần setCount(count + 1) từ snapshot hiện tại (${currentSnapshot}):<br>
    - Lệnh 1: yêu cầu giá trị mới = ${currentSnapshot} + 1 = ${req1}<br>
    - Lệnh 2: yêu cầu giá trị mới = ${currentSnapshot} + 1 = ${req2}<br>
    - Lệnh 3: yêu cầu giá trị mới = ${currentSnapshot} + 1 = ${req3}<br>
    => <strong>Kết quả sau commit: count = ${sim2Count} (Chỉ tăng thêm 1 đơn vị!)</strong>
  `;
};
window.runFunctionalBatch = function(out) {
  const start = sim2Count;
  // Mimics 3 setCount(c => c + 1)
  const q1 = start + 1;
  const q2 = q1 + 1;
  const q3 = q2 + 1;
  sim2Count = q3;
  out.innerHTML = `
    🟢 Đang chạy 3 lần setCount(c => c + 1) qua hàng đợi Queue:<br>
    - Updater 1: ${start} -> ${q1}<br>
    - Updater 2: ${q1} -> ${q2}<br>
    - Updater 3: ${q2} -> ${q3}<br>
    => <strong>Kết quả sau commit: count = ${sim2Count} (Tăng chuẩn xác 3 đơn vị!)</strong>
  `;
};
window.resetSim2 = function(out) {
  sim2Count = 0;
  out.textContent = "Giá trị State hiện tại: count = 0";
};

// Simulator Lesson 3
let sim3Cart = { itemsCount: 0, totalPrice: 0, status: "idle" };
window.reducerAddItem = function(out) {
  sim3Cart = {
    itemsCount: sim3Cart.itemsCount + 1,
    totalPrice: sim3Cart.totalPrice + 45,
    status: "item_added"
  };
  out.innerHTML = `
    Đã dispatch Action: <code>{ type: 'item_added', price: 45 }</code><br>
    -> Reducer thuần khiết trả về state mới: <strong>${JSON.stringify(sim3Cart)}</strong>
  `;
};
window.reducerClear = function(out) {
  sim3Cart = { itemsCount: 0, totalPrice: 0, status: "idle" };
  out.innerHTML = `
    Đã dispatch Action: <code>{ type: 'cart_cleared' }</code><br>
    -> State được làm sạch: <strong>${JSON.stringify(sim3Cart)}</strong>
  `;
};

// Simulator Lesson 4
let sim4Ref = { current: 0 };
let sim4State = 0;
let sim4Renders = 1;
window.incrementRef = function(out) {
  sim4Ref.current += 1;
  out.innerHTML = `
    Đã gán ref.current = ${sim4Ref.current}.<br>
    ⚡ <strong>Lưu ý:</strong> React KHÔNG kích hoạt re-render! (Render Count vẫn giữ nguyên là ${sim4Renders}).
  `;
};
window.incrementState = function(out) {
  sim4State += 1;
  sim4Renders += 1;
  out.innerHTML = `
    Đã gọi setState(count = ${sim4State}).<br>
    🔄 <strong>Component Re-rendered!</strong> (Tổng số lần Render: ${sim4Renders} | ref.current: ${sim4Ref.current}).
  `;
};
window.resetSim4 = function(out) {
  sim4Ref.current = 0;
  sim4State = 0;
  sim4Renders = 1;
  out.textContent = "Component Render Count: 1 | state.count: 0 | ref.current: 0";
};

// Simulator Lesson 5
let sim5Guest = 0;
window.renderCupNormal = function(out) {
  sim5Guest += 1;
  out.innerHTML = `
    [Normal Mode]: Render 1 lần -> Tách trà cho khách số #${sim5Guest}
  `;
};
window.renderCupStrict = function(out) {
  sim5Guest += 1; // First call
  sim5Guest += 1; // StrictMode intentional 2nd call
  out.innerHTML = `
    🛡️ [React.StrictMode]: Cố tình render 2 lần để phát hiện impure code!<br>
    -> Biến toàn cục guest bị tăng 2 lần liên tiếp: Tách trà cho khách số #${sim5Guest} (LỖI ĐÃ BỊ BẮT LẺ!).
  `;
};
window.resetSim5 = function(out) {
  sim5Guest = 0;
  out.textContent = "Khởi tạo ban đầu: guest = 0";
};

// Simulator Lesson 6
let currentRoom = "General";
window.switchRoomVip = function(out) {
  out.innerHTML = `
    1. [Cleanup cũ]: Ngắt kết nối phòng '${currentRoom}' (disconnect)<br>
    2. [Commit DOM]: Giao diện chuyển sang hiển thị phòng 'VIP'<br>
    3. [Setup mới]: Bắt đầu mở kết nối mới tới phòng 'VIP' (connect)
  `;
  currentRoom = "VIP";
};
window.switchRoomGen = function(out) {
  out.innerHTML = `
    1. [Cleanup cũ]: Ngắt kết nối phòng '${currentRoom}' (disconnect)<br>
    2. [Commit DOM]: Giao diện chuyển sang hiển thị phòng 'General'<br>
    3. [Setup mới]: Bắt đầu mở kết nối mới tới phòng 'General' (connect)
  `;
  currentRoom = "General";
};
window.unmountRoomSim = function(out) {
  out.innerHTML = `
    ❌ Component bị Unmount khỏi cây UI!<br>
    -> React gọi hàm Cleanup: Ngắt kết nối phòng '${currentRoom}' và dọn sạch bộ nhớ.
  `;
};

// Simulator Lesson 7
window.testRaceWithoutAbort = function(out) {
  out.innerHTML = "⏳ Đang gửi Request A (Chậm: 1200ms) và Request B (Nhanh: 300ms)...";
  setTimeout(() => {
    out.innerHTML = "✅ [300ms]: Request B hoàn tất -> Hiển thị kết quả User B.";
    setTimeout(() => {
      out.innerHTML += "<br>❌ [1200ms]: Request A cũ kỹ vừa về tới và <strong>ĐÈ LÊN DỮ LIỆU USER B! (RACE CONDITION)</strong>";
    }, 900);
  }, 300);
};

window.testRaceWithAbort = function(out) {
  out.innerHTML = "⏳ Đang gửi Request A kèm controllerA...<br>👉 Người dùng bấm Request B -> Gọi controllerA.abort() ngay lập tức!";
  setTimeout(() => {
    out.innerHTML = "✅ [300ms]: Request B hoàn tất an toàn -> Hiển thị kết quả User B.<br>🛡️ Request A bị hủy và chặn đứng trong catch(AbortError)! Không có dữ liệu cũ nào đè lên.";
  }, 300);
};

// Simulator Lesson 8
window.testTooltipEffect = function(out) {
  out.innerHTML = `
    1. [Browser Paint]: Tooltip xuất hiện ở góc mặc định (0, 0) -> <strong>Người dùng nhìn thấy bị giật!</strong><br>
    2. [useEffect chạy]: Đo getBoundingClientRect() và cập nhật tọa độ -> Nhảy vị trí sau 1 frame.
  `;
};
window.testTooltipLayoutEffect = function(out) {
  out.innerHTML = `
    1. [useLayoutEffect chạy đồng bộ]: Đo getBoundingClientRect() và gán tọa độ chính xác.<br>
    2. [Browser Paint]: Trình duyệt vẽ một lần duy nhất với tọa độ đúng -> <strong>Hoàn toàn không bị giật nhấp nháy!</strong>
  `;
};

// ==========================================
// 6. REQRES LIVE LAB (SLIDE 46 IMPLEMENTATION)
// ==========================================

let activeReqResController = null;
let currentReqResPage = 1;
let debounceTimeout = null;

// Mock fallback data in case ReqRes public endpoint is offline / rate limited
const MOCK_USERS_P1 = [
  { id: 1, email: "george.bluth@reqres.in", first_name: "George", last_name: "Bluth", avatar: "https://reqres.in/img/faces/1-image.jpg" },
  { id: 2, email: "janet.weaver@reqres.in", first_name: "Janet", last_name: "Weaver", avatar: "https://reqres.in/img/faces/2-image.jpg" },
  { id: 3, email: "emma.wong@reqres.in", first_name: "Emma", last_name: "Wong", avatar: "https://reqres.in/img/faces/3-image.jpg" },
  { id: 4, email: "eve.holt@reqres.in", first_name: "Eve", last_name: "Holt", avatar: "https://reqres.in/img/faces/4-image.jpg" },
  { id: 5, email: "charles.morris@reqres.in", first_name: "Charles", last_name: "Morris", avatar: "https://reqres.in/img/faces/5-image.jpg" },
  { id: 6, email: "tracey.ramos@reqres.in", first_name: "Tracey", last_name: "Ramos", avatar: "https://reqres.in/img/faces/6-image.jpg" }
];

const MOCK_USERS_P2 = [
  { id: 7, email: "michael.lawson@reqres.in", first_name: "Michael", last_name: "Lawson", avatar: "https://reqres.in/img/faces/7-image.jpg" },
  { id: 8, email: "lindsay.ferguson@reqres.in", first_name: "Lindsay", last_name: "Ferguson", avatar: "https://reqres.in/img/faces/8-image.jpg" },
  { id: 9, email: "tobias.funke@reqres.in", first_name: "Tobias", last_name: "Funke", avatar: "https://reqres.in/img/faces/9-image.jpg" },
  { id: 10, email: "byron.fields@reqres.in", first_name: "Byron", last_name: "Fields", avatar: "https://reqres.in/img/faces/10-image.jpg" },
  { id: 11, email: "george.edwards@reqres.in", first_name: "George", last_name: "Edwards", avatar: "https://reqres.in/img/faces/11-image.jpg" },
  { id: 12, email: "rachel.howell@reqres.in", first_name: "Rachel", last_name: "Howell", avatar: "https://reqres.in/img/faces/12-image.jpg" }
];

function initReqResLab() {
  const p1Btn = document.getElementById("reqres-page-1-btn");
  const p2Btn = document.getElementById("reqres-page-2-btn");
  const searchInput = document.getElementById("reqres-search-input");
  const raceBtn = document.getElementById("reqres-trigger-race-test");

  if (p1Btn) p1Btn.addEventListener("click", () => fetchReqResUsers(1));
  if (p2Btn) p2Btn.addEventListener("click", () => fetchReqResUsers(2));

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      clearTimeout(debounceTimeout);
      const query = e.target.value.trim();
      debounceTimeout = setTimeout(() => {
        fetchReqResUsers(currentReqResPage, query);
      }, 400); // 400ms Debounce
    });
  }

  if (raceBtn) {
    raceBtn.addEventListener("click", () => {
      triggerRaceConditionSimulation();
    });
  }

  // Initial load
  fetchReqResUsers(1);
}

async function fetchReqResUsers(page = 1, searchQuery = "") {
  currentReqResPage = page;
  const grid = document.getElementById("reqres-users-grid");
  const banner = document.getElementById("reqres-status-banner");
  const p1Btn = document.getElementById("reqres-page-1-btn");
  const p2Btn = document.getElementById("reqres-page-2-btn");

  if (p1Btn && p2Btn) {
    p1Btn.className = page === 1 ? "btn btn-primary" : "btn btn-secondary";
    p2Btn.className = page === 2 ? "btn btn-primary" : "btn btn-secondary";
  }

  // 1. Cleanup / Cancel previous in-flight request via AbortController
  if (activeReqResController) {
    activeReqResController.abort();
    if (banner) {
      banner.innerHTML = "⚡ <code>controller.abort()</code> vừa kích hoạt để hủy request cũ!";
    }
  }

  activeReqResController = new AbortController();
  const signal = activeReqResController.signal;

  // 2. Render Loading Skeletons
  renderSkeletons(grid);

  try {
    if (banner) banner.textContent = `📡 Đang gọi API: https://reqres.in/api/users?page=${page}...`;

    let users = [];
    try {
      const response = await fetch(`https://reqres.in/api/users?page=${page}`, { signal });
      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
      const json = await response.json();
      users = json.data;
    } catch (networkErr) {
      if (networkErr.name === "AbortError") {
        return; // Normal cancellation, do not render error
      }
      // Graceful fallback to mock data if offline
      users = page === 1 ? MOCK_USERS_P1 : MOCK_USERS_P2;
    }

    // 3. Filter by search query if any
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      users = users.filter(u => 
        u.first_name.toLowerCase().includes(q) ||
        u.last_name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }

    // 4. Render Results or Empty State
    renderReqResUsers(grid, users, searchQuery);
    if (banner) banner.textContent = `🟢 Thành công! Hiển thị ${users.length} người dùng (Trang ${page}).`;

  } catch (err) {
    if (err.name === "AbortError") return;
    if (grid) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--danger-color); background: var(--danger-bg); border-radius: var(--radius-md);">
          <h4>Đã xảy ra lỗi khi tải dữ liệu!</h4>
          <p>${err.message}</p>
          <button class="btn btn-secondary" onclick="fetchReqResUsers(${page})" style="margin-top: 0.5rem;">Thử lại</button>
        </div>
      `;
    }
  }
}

function renderSkeletons(container) {
  if (!container) return;
  container.innerHTML = Array(6).fill(0).map(() => `
    <div class="skeleton-card"></div>
  `).join("");
}

function renderReqResUsers(container, users, query) {
  if (!container) return;

  if (users.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; padding: 2.5rem; text-align: center; background: var(--bg-color); border: 1px dashed var(--border-color); border-radius: var(--radius-md);">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</div>
        <h4>Không tìm thấy kết quả phù hợp cho "${query}"</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Hãy thử tìm kiếm với từ khóa khác như George, Janet, Emma...</p>
      </div>
    `;
    return;
  }

  container.innerHTML = users.map(u => `
    <article class="user-card">
      <img src="${u.avatar}" alt="${u.first_name} ${u.last_name}" class="user-avatar" loading="lazy" onerror="this.src='https://via.placeholder.com/60'">
      <div class="user-info">
        <h4>${u.first_name} ${u.last_name}</h4>
        <p>${u.email}</p>
        <span style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);">ID: #${u.id}</span>
      </div>
    </article>
  `).join("");
}

function triggerRaceConditionSimulation() {
  const banner = document.getElementById("reqres-status-banner");
  if (banner) {
    banner.innerHTML = "🧪 <strong>Kiểm thử:</strong> Gửi Request Trang 1 (delay 1.5s) rồi ngay lập tức gửi Request Trang 2! Quan sát AbortController hủy Request 1...";
  }

  // Trigger rapid succession
  fetchReqResUsers(1);
  setTimeout(() => {
    fetchReqResUsers(2);
  }, 120);
}

// Start app on DOMContentLoaded
document.addEventListener("DOMContentLoaded", initApp);
