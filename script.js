// Dữ liệu tình huống được chia theo Tầng (Levels). Mỗi tầng có danh sách các câu hỏi.
// Hệ thống sẽ lấy ngẫu nhiên và xáo trộn các câu hỏi mỗi lần chơi.
const questionBanks = [
    // Tầng 1: Dễ - Nhận diện cơ bản
    [
        {
            text: "Tôi không có thời gian giải thích dài dòng! Hệ thống bị lỗi khiến tôi không thể hoàn tất thanh toán. Các anh/chị hãy xử lý vấn đề này cho tôi ngay lập tức, tôi cần xác nhận hoàn thành trong hôm nay!",
            correctType: "D",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=ffdfbf",
            hint: "Khách hàng này đang rất vội vã, thái độ mệnh lệnh, đi thẳng vào vấn đề và chỉ quan tâm đến CÔNG VIỆC/KẾT QUẢ thay vì cảm xúc.",
            responses: [
                { text: "Dạ, em hiểu anh đang vội. Em sẽ trực tiếp kiểm tra hệ thống ngay bây giờ và gửi báo cáo kết quả xử lý cho anh trong vòng 5 phút tới.", isCorrect: true, feedback: "Chính xác! Cần đi thẳng vào giải pháp và cam kết mốc thời gian rõ ràng." },
                { text: "Chào anh, em rất xin lỗi vì sự bất tiện này. Dạo này bên em hệ thống hơi chập chờn, anh vui lòng cung cấp thêm thông tin chi tiết lỗi ạ?", isCorrect: false, feedback: "Chưa phù hợp. Sự vòng vo giải thích lý do chỉ làm người nhóm D thêm tức giận." },
                { text: "Dạ vâng, để tụi em cử nhân viên kỹ thuật rà soát lại quy trình hệ thống xem sao. Anh từ từ hãng nóng vội nhé, mọi chuyện sẽ ổn thôi.", isCorrect: false, feedback: "Chưa phù hợp. Khuyên người nhóm D bớt nóng vội là một sai lầm trong giao tiếp." }
            ]
        },
        {
            text: "Chào bạn! Chúc một ngày tốt lành nhé. Mình đang xem qua mấy gói dịch vụ bên bạn xây dựng, thấy có vẻ khá thú vị đây! Nhưng mình vẫn chưa rõ chọn gói nào để team có thể tương tác vui vẻ với nhau nhất.",
            correctType: "I",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=b6e3f4",
            hint: "Thái độ thân thiện, cởi mở, sử dụng từ khóa cảm xúc như 'tốt lành', 'thú vị', 'vui vẻ', chú trọng đến MỐI QUAN HỆ.",
            responses: [
                { text: "Dạ vâng, để tiết kiệm thời gian, em xin báo giá luôn: Gói A giá 200k/tháng, gói B giá 500k/tháng. Chị chốt chọn gói nào ạ?", isCorrect: false, feedback: "Quá khô khan, quá cứng nhắc và tạo cảm giác thúc ép đối với một người thích giao tiếp mở." },
                { text: "Chào chị! Nghe chị nhắc tới team là em thấy năng lượng ngập tràn rồi! Bên em có gói 'Gắn kết' cực kỳ phù hợp với văn hóa vui vẻ của team mình đấy ạ!", isCorrect: true, feedback: "Tuyệt vời! Bắt nhịp tốt sự hào hứng của khách hàng và duy trì sự thân thiện làm trọng tâm." },
                { text: "Chị vui lòng điền form yêu cầu theo quy định đính kèm dưới đây để em có cơ sở tư vấn gói cước phù hợp nhất với tiêu chuẩn công ty nhé.", isCorrect: false, feedback: "Người nhóm I ghét các thủ tục nhàm chán và những quy định cứng nhắc." }
            ]
        }
    ],
    // Tầng 2: Trung bình - Lời nói tinh tế hơn, cần sự đồng cảm hoặc dữ liệu
    [
        {
            text: "Theo tôi thấy, hệ thống mới có vẻ sở hữu nhiều ưu điểm hiện đại. Tuy nhiên, mọi người đã quen dùng hệ thống cũ nhiều năm nay rồi. Việc chuyển đổi đột ngột liệu có rủi ro làm mất thông tin hệ thống không? Tôi thật sự khá lo lắng về điều này.",
            correctType: "S",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Max&backgroundColor=c0aede",
            hint: "Họ sợ sự thay đổi, sợ rủi ro, cần người đồng hành và ngôn từ mang tính TRẤN AN, ĐẢM BẢO AN TOÀN.",
            responses: [
                { text: "Chị yên tâm, hệ thống mới này công ty em đã test năng lực kỹ lắm rồi, 100% không thể mất dữ liệu được đâu, chị cứ dùng đi.", isCorrect: false, feedback: "Chỉ cam đoan suông bằng lời hứa hẹn và thúc ép họ dùng là chưa đủ để người nhóm S an tâm." },
                { text: "Dạ em rất hiểu sự băn khoăn của chị. Em cam kết dữ liệu được an toàn tuyệt đối, bên em sẽ trực tiếp đồng hành hỗ trợ team mình từng bước ạ.", isCorrect: true, feedback: "Chính xác! Đưa ra sự đảm bảo an toàn đồng thời cung cấp sự đồng hành cá nhân dài hạn." },
                { text: "Tuần sau bên em bắt buộc đóng cửa hệ thống cũ rồi, nên chị không có cách nào khác ngoài việc tiến hành chuyển đổi sang hệ thống mới đâu ạ.", isCorrect: false, feedback: "Thúc ép và dùng từ 'bắt buộc' là điều tuyệt đối cấm kỵ khi làm việc với nhóm S." }
            ]
        },
        {
            text: "Chào bạn. Tôi vừa xem qua bảng giá, nhưng tôi cần bạn cung cấp tài liệu chi tiết mô tả rõ ràng cách định giá cho từng hạng mục công việc. Liệu điều khoản 3.1 trong hợp đồng tiêu chuẩn có áp dụng hồi tố cho các phụ lục phát sinh không?",
            correctType: "C",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jocelyn&backgroundColor=fffbbf",
            hint: "Hỏi cực kỳ chi tiết, dùng từ ngữ chuyên ngành (hồi tố, hạng mục, khoản 3.1), đưa ra yêu cầu cụ thể về TÀI LIỆU CHỨNG MINH.",
            responses: [
                { text: "Dạ anh yên tâm hoàn toàn nhé, giá bên em ưu đãi tốt nhất thị trường rồi. Anh tranh thủ lập hợp đồng luôn chiều nay để nhận khuyến mãi ạ.", isCorrect: false, feedback: "Nhóm C không tin vào lời quảng cáo suông và cực kỳ ghét bị hối thúc chốt sale dựa vào khuyến mãi." },
                { text: "Phải nói là em vô cùng nể phục khả năng nhìn nhận công việc cực kỳ tỉ mỉ và xuất sắc của anh luôn đấy. Anh giỏi quá!", isCorrect: false, feedback: "Khen ngợi nịnh nọt làm nhóm C nghi ngờ về tính chuyên môn của bạn, họ không quan tâm bạn nghĩ gì về họ." },
                { text: "Chào anh, điều khoản 3.1 không áp dụng hồi tố thưa anh. Em cũng vừa đính kèm vào email Phụ lục B mô tả công thức tính phí rất chi tiết ạ.", isCorrect: true, feedback: "Đúng! Cung cấp trực diện thông tin chính xác, logic và đi kèm tài liệu đối chứng bằng văn bản." }
            ]
        }
    ],
    // Tầng 3: Khó - Nội dung đa tầng, nhiều cám dỗ đánh lạc hướng
    [
        {
            text: "Trong file báo cáo anh vừa gửi hôm qua, em phát hiện có sự sai lệch 0.05% ở dòng ngân sách dự phòng so với dữ liệu trích xuất từ CRM nội bộ lúc 15:00 ngày 28/02. Anh có thể trực tiếp giải thích về sự sai lệch này và kiểm tra lại thuật toán không?",
            correctType: "C",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas&backgroundColor=e2f4b6",
            hint: "Người này đưa ra dữ liệu với độ chính xác cao (0.05%, 15:00 28/02). Việc thách thức 'thuật toán' cho thấy họ cần CÂU TRẢ LỜI CÓ TÍNH HỆ THỐNG.",
            responses: [
                { text: "Dạ xin lỗi anh nha, sai số nhỏ lẻ xíu xiu đó không tác động gì đến tổng quan lợi nhuận dự án đâu ạ, anh cứ du di bỏ qua giúp em nhé.", isCorrect: false, feedback: "Tuyệt đối không được gạt bỏ sự chính xác trước mặt nhóm C. Xin xỏ sự linh động sẽ khiến bạn mất điểm trầm trọng." },
                { text: "Em thành thật xin lỗi vì sự bất cẩn nghiêm trọng này. Em đã làm bản kiểm điểm và sẽ tiến hành phạt nặng nhân sự phụ trách file cáo cáo đó.", isCorrect: false, feedback: "Khách hàng nhóm C cần nguyên nhân logic của hệ thống chứ không bận tâm đến việc bạn kỷ luật tình cảm ai." },
                { text: "Chào bạn. Điểm chênh lệch 0.05% xuất phát từ quy tắc làm tròn số thập phân thứ 3 ở hệ thống. Em xin đính kèm log dữ liệu gốc để bạn tự đối chiếu.", isCorrect: true, feedback: "Tuyệt vời! Giải thích nguyên nhân bằng nền tảng logic/quy tắc rõ ràng và dâng kèm dữ liệu gốc minh bạch." }
            ]
        },
        {
            text: "Từ sáng hôm qua đến giờ hệ thống máy chủ cứ báo lỗi chập chờn liên tục. Cậu xem thế nào nhúng tay vào thu xếp giúp tớ với, tớ rối đến mức không biết phải lấy số liệu báo cáo kiểu gì. Chậm trễ nữa tớ sẽ bị sếp la chết mất... làm sao bây giờ?",
            correctType: "S",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chloe&backgroundColor=c0aede",
            hint: "Đang biểu lộ sự yếu đuối, hoảng loạn, sợ hãi áp lực công việc, thực sự đang cần tìm kiếm một ĐIỂM TỰA AN TOÀN TỨC THỜI.",
            responses: [
                { text: "Quy trình xin hỗ trợ là cậu nhắn lại chi tiết log hệ thống lỗi qua email support@company.com đi để có người check, tớ không nắm mảng này.", isCorrect: false, feedback: "Tuyệt tình đẩy trách nhiệm qua quy trình cứng ngắc khiến người đang gặp khủng hoảng (nhóm S) sẽ càng hoảng loạn tột độ." },
                { text: "Hệ thống lỗi trên cục máy chủ mẹ toàn khu vực rồi cậu ơi, ai cũng bị chứ chẳng riêng cậu đâu, tình hình chung rồi thì ráng ngồi im đợi đi.", isCorrect: false, feedback: "Dù nói ra sự thật nhưng lại mang âm hưởng dửng dưng, thiếu đi điểm mấu chốt là sự đồng cảm và hỗ trợ." },
                { text: "Trời ơi khổ thân cậu. Cậu bình tĩnh ngồi nghỉ nhé! Tớ sẽ qua trực tiếp nhờ anh IT check tài khoản của cậu. Cậu lấy tạm file backup tớ vừa gửi nhé.", isCorrect: true, feedback: "Hoàn hảo! Trấn an tâm lý mềm mỏng, xắn tay vào giúp đỡ bằng hành động trực tiếp và đề xuất cứu cánh tạm thời." }
            ]
        }
    ],
    // Tầng 4: Cực Khó - Timebomb + Lời thoại lấp liếm
    [
        {
            text: "Hi cậu ơi! Trời ơi tớ vừa đọc file proposal bên cậu gửi mà tớ háo hức quá luôn! Thiết kế đẹp xỉu, ý tưởng bay bổng cực kỳ. Nhưng mà tớ chợt mường tượng, lỡ như sếp tớ ổng bảo tổng chi phí này hơi cao thì tớ biết lươn lẹo nói sao giờ ta? Mà thôi kệ, chiều mai team mình đi cà phê gặp gỡ cho xôm tụ nha!",
            correctType: "I",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lily&backgroundColor=ffdff6",
            hint: "Rất nhiệt tình tung hô, nói chuyện đánh trống lảng/chuyển chủ đề siêu nhanh (từ giá tiền sang rủ đi chơi), trọng TƯƠNG TÁC XÃ HỘI.",
            responses: [
                { text: "Chào bạn. Về vấn đề chi phí hợp đồng, các khoản mục đã được chúng tôi áp dụng mức chiết khấu 5% theo thỏa thuận. Đề nghị bạn kiểm tra lại kỹ.", isCorrect: false, feedback: "Một gáo nước lạnh tạt thẳng vào sự nhiệt tình của nhóm I bằng những câu từ quá cứng nhắc, đóng băng hoàn toàn mối quan hệ." },
                { text: "Ôi cảm ơn cậu nhiều nha, nghe cậu khen mà tớ vui tràn trề tới tận tuần sau luôn! Còn chi phí cậu yên tâm, mai ra cà phê tớ chuẩn bị slide nịnh sếp cho!", isCorrect: true, feedback: "Tuyệt đỉnh! Bắt ngay lấy sự hào hứng, cung cấp công cụ trực quan để họ đối phó công việc, lại chốt được cái hẹn đi chơi." },
                { text: "Chào cậu nha. Việc cậu thấy ái ngại về chi phí cũng là lẽ bình thường thôi. Để tớ tranh thủ ném cho cậu cái file excel tổng hợp chi phí các bên để cậu so nhé.", isCorrect: false, feedback: "Nhóm I nhìn thấy file Excel chằng chịt hàng trăm con số rắc rối là họ sẽ lập tức bỏ qua và ngó lơ bạn ngay." }
            ]
        },
        {
            text: "Lắng nghe này, tôi không cần biết cái lý do khách quan tại sao lại thiếu hụt vật tư! Hợp đồng ký chốt cứng việc nghiệm thu giai đoạn 1 diễn ra vào đúng thứ Bảy tuần này. Anh hãy yêu cầu bộ phận điều phối dừng các dự án phụ và tập trung xử lý cho tôi. Ngay bây giờ!",
            correctType: "D",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver&backgroundColor=ffbaba",
            hint: "Lời lẽ như ra lệnh, hoàn toàn bỏ qua hoàn cảnh khách quan, cực kỳ nóng nảy, theo đuổi SỰ THỐNG TRỊ và KIỂM SOÁT ĐÍCH ĐẾN.",
            responses: [
                { text: "Dạ thưa sếp, thành thật mà nói tụi em đang vấp phải chút rào cản quá lớn về thiên tai lũ lụt nên chuỗi cung ứng bị đứt đoạn không thể tránh khỏi.", isCorrect: false, feedback: "Nhóm D không bao giờ muốn phải nghe lý do hay hoàn cảnh biện minh, điều đó vô tình cho thấy bạn bất lực." },
                { text: "Tôi nắm được mức độ đặc biệt nghiêm trọng của thời hạn. Chiều nay tôi sẽ tăng cường thêm nhân sự trực đêm và cam kết 7 giờ sáng thứ Bảy sẽ xong.", isCorrect: true, feedback: "Bản lĩnh! Chứng minh bạn nắm quyền kiểm soát ngược lại vấn đề, đưa ra hành động tức thì và đáp ứng kì vọng thời gian." },
                { text: "Dạ anh ơi, anh cứ hít sâu bình tĩnh lại để giữ gìn sức khỏe cho bản thân mình trước đã ạ. Mọi người bên em vẫn đang ráo riết làm đêm làm ngày cơ mà.", isCorrect: false, feedback: "Việc khuyên nhóm D 'bình tĩnh' trong lúc đang dầu sôi lửa bỏng giống như bạn đang coi thường sự khẩn cấp của việc đó." }
            ]
        }
    ]
];

// Trạng thái Game
let activeScenarios = []; // Mảng chứa các câu hỏi đã được xáo trộn cho ván chơi
let currentLevel = 0;
let currentQuestionInLevel = 0;
let totalScore = 0;
let unlockedSkills = { hint: false, fiftyFifty: false, time: false };

// Biến tính năng Cảm xúc Khách hàng
const MOODS = ['😄', '🙂', '😐', '😠', '😡'];
let currentMoodIndex = 1; // Khởi đầu hơi vui / bình thường
let isCurrentQuestionAnsweredCorrectly = false;
let attemptsThisQuestion = 0;

let timerInterval;
const TIME_LIMITS = [0, 0, 45, 30]; // Tầng 1,2: Không giới hạn. Tầng 3: 45s. Tầng 4: 30s
let timeLeft = 0;

const ui = {
    startBtn: document.getElementById('start-btn'),
    progressBar: document.getElementById('progress-bar'),
    questionCounter: document.getElementById('question-counter'),
    scoreDisplay: document.getElementById('score-display'),
    levelBadge: document.getElementById('level-badge'),
    
    // Skills
    btnHint: document.getElementById('skill-hint'),
    btn5050: document.getElementById('skill-5050'),
    btnTime: document.getElementById('skill-time'),
    
    // Timer
    timerContainer: document.getElementById('timer-container'),
    timerBar: document.getElementById('timer-bar'),

    // Gameplay
    avatarWrapper: document.getElementById('avatar-wrapper'),
    customerImg: document.getElementById('customer-img'),
    customerMood: document.getElementById('customer-mood'),
    scenarioText: document.getElementById('scenario-text'),
    phase1: document.getElementById('phase-1'),
    phase2: document.getElementById('phase-2'),
    discOptions: document.querySelectorAll('.disc-option'),
    responseOptionsContainer: document.getElementById('response-options'),
    
    // Modals
    feedbackModal: document.getElementById('feedback-modal'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackText: document.getElementById('feedback-text'),
    nextBtn: document.getElementById('next-btn'),
    
    // Screens
    intro: document.getElementById('intro-screen'),
    scenario: document.getElementById('scenario-screen'),
    result: document.getElementById('result-screen'),
    finalScore: document.getElementById('final-score'),
    finalMessage: document.getElementById('final-message'),
    restartBtn: document.getElementById('restart-btn')
};

function init() {
    ui.startBtn.addEventListener('click', startGame);
    ui.discOptions.forEach(btn => btn.addEventListener('click', handleDiscSelection));
    ui.nextBtn.addEventListener('click', handleNextTransition);
    ui.restartBtn.addEventListener('click', startGame);
    
    // Skills event
    ui.btnHint.addEventListener('click', useHintSkill);
    ui.btn5050.addEventListener('click', use5050Skill);
    ui.btnTime.addEventListener('click', useTimeSkill);
}

function showScreen(screen) {
    ui.intro.classList.remove('active');
    ui.scenario.classList.remove('active');
    ui.result.classList.remove('active');
    screen.classList.add('active');
}

function startGame() {
    // Clone và xáo trộn ngẫu nhiên dữ liệu gốc
    activeScenarios = questionBanks.map(level => {
        // Sao chép và xáo trộn mảng câu hỏi
        return [...level].sort(() => Math.random() - 0.5);
    });

    currentLevel = 0;
    currentQuestionInLevel = 0;
    totalScore = 0;
    unlockedSkills = { hint: false, fiftyFifty: false, time: false };
    
    showScreen(ui.scenario);
    updateUIForLevel();
    loadQuestion();
}

function getLevelName(index) {
    const names = ["Tầng 1 - Dễ", "Tầng 2 - Trung Bình", "Tầng 3 - Khó", "Tầng 4 - Cực Khó"];
    return names[index] || `Tầng ${index+1}`;
}

function updateUIForLevel() {
    ui.levelBadge.textContent = getLevelName(currentLevel);
    
    // Reset và Cập nhật kỹ năng
    if (currentLevel >= 1) { // Tầng 2
        unlockedSkills.hint = true;
        ui.btnHint.disabled = false;
        ui.btnHint.querySelector('.skill-cost').textContent = "(Sẵn sàng)";
    }
    if (currentLevel >= 2) { // Tầng 3
        unlockedSkills.fiftyFifty = true;
        ui.btn5050.disabled = false;
        ui.btn5050.querySelector('.skill-cost').textContent = "(Sẵn sàng)";
    }
    if (currentLevel >= 3) { // Tầng 4
        unlockedSkills.time = true;
        ui.btnTime.disabled = false;
        ui.btnTime.querySelector('.skill-cost').textContent = "(Sẵn sàng)";
    }
}

function startTimer() {
    let limit = TIME_LIMITS[currentLevel];
    if (limit <= 0) {
        ui.timerContainer.style.display = 'none';
        return;
    }
    
    // Logic mới: Càng về sau câu hỏi thì thời gian khởi tạo càng bị rút ngắn đi
    // Mỗi câu hỏi trôi qua sẽ trừ đi 1.5 giây thời gian cho phép (nhưng không dưới 10s)
    const penaltyTime = currentQuestionInLevel * 1.5;
    limit = Math.max(10, limit - penaltyTime);
    
    ui.timerContainer.style.display = 'block';
    timeLeft = limit;
    ui.timerBar.style.width = '100%';
    ui.timerBar.style.backgroundColor = 'var(--error)';
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft -= 0.1;
        const percentage = (timeLeft / limit) * 100;
        ui.timerBar.style.width = `${percentage}%`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 100);
}

function resumeTimer() {
    const limit = TIME_LIMITS[currentLevel];
    if (limit <= 0) return;
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft -= 0.1;
        const percentage = (timeLeft / limit) * 100;
        ui.timerBar.style.width = `${percentage}%`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 100);
}

function handleTimeOut() {
    // Khi hết giờ coi như làm sai không cứu vãn
    isCurrentQuestionAnsweredCorrectly = true; // ép sang chuyển câu tiếp theo
    attemptsThisQuestion = 99; // Phạt điểm
    ui.customerMood.textContent = MOODS[4]; // 😡
    
    ui.feedbackModal.classList.add('active');
    ui.feedbackIcon.className = 'icon-error';
    ui.feedbackIcon.textContent = '⏳';
    ui.feedbackTitle.textContent = 'HẾT GIỜ!';
    ui.feedbackText.textContent = "Bạn đã bỏ lỡ thời cơ vàng. Nếu chần chừ lâu, khách hàng sẽ càng giận dữ hơn.";
}

function getTotalQuestions() {
    // Tính tổng số câu hỏi thực tế trong ván chơi này
    return activeScenarios.reduce((total, level) => total + level.length, 0);
}

function getCurrentQuestionNumber() {
    let count = 0;
    for(let i=0; i < currentLevel; i++) count += activeScenarios[i].length;
    return count + currentQuestionInLevel + 1;
}

function loadQuestion() {
    const scenario = activeScenarios[currentLevel][currentQuestionInLevel];
    attemptsThisQuestion = 0;
    isCurrentQuestionAnsweredCorrectly = false;
    
    // Cảm xúc ban đầu
    currentMoodIndex = 1; // 🙂
    ui.customerMood.textContent = MOODS[currentMoodIndex];
    ui.avatarWrapper.classList.remove('shake');
    
    // UI states
    ui.phase1.classList.add('active');
    ui.phase2.classList.remove('active');
    
    // Kích hoạt lại các nút DISC (phòng khi 50/50 đã dùng)
    ui.discOptions.forEach(btn => {
        btn.style.display = 'flex';
        btn.style.opacity = '1';
    });

    // Cập nhật text UI
    ui.customerImg.src = scenario.avatar;
    ui.scenarioText.textContent = `"${scenario.text}"`;
    ui.scoreDisplay.textContent = `Điểm: ${totalScore}`;
    
    ui.questionCounter.textContent = `Tình huống ${getCurrentQuestionNumber()}/${getTotalQuestions()}`;
    ui.progressBar.style.width = `${((getCurrentQuestionNumber() - 1) / getTotalQuestions()) * 100}%`;

    // Phase 2 setup
    ui.responseOptionsContainer.innerHTML = '';
    
    // Xáo trộn ngẫu nhiên các câu trả lời
    const shuffledResponses = [...scenario.responses].sort(() => Math.random() - 0.5);
    
    shuffledResponses.forEach((resp) => {
        const btn = document.createElement('button');
        btn.className = 'response-btn';
        btn.textContent = resp.text;
        btn.onclick = () => handleResponseSelection(resp, btn);
        ui.responseOptionsContainer.appendChild(btn);
    });

    startTimer();
}

function handleDiscSelection(e) {
    ui.phase1.classList.remove('active');
    ui.phase2.classList.add('active');
}

function handleResponseSelection(response, btn) {
    clearInterval(timerInterval);
    
    if (response.isCorrect) {
        isCurrentQuestionAnsweredCorrectly = true;
        // Cộng điểm
        totalScore++;
        ui.scoreDisplay.textContent = `Điểm: ${totalScore}`;
        
        // Cập nhật Cảm xúc: Vui sướng
        currentMoodIndex = 0; // 😄
        ui.customerMood.textContent = MOODS[currentMoodIndex];
        
        // Hiệu ứng pháo giấy Confetti mượt mà
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#10B981', '#3B82F6', '#8B5CF6'] // Màu sắc theo nhận diện game
            });
        }
        
        showModal(true, response.feedback);
    } else {
        isCurrentQuestionAnsweredCorrectly = false; // Đánh dấu đã sai
        
        // Khách hàng tức giận tột độ ngay lập tức khi chọn sai (Hard mode)
        ui.customerMood.textContent = MOODS[4]; // 😡 Mức cao nhất
        
        // Rung lắc avt và nháy đỏ toàn màn hình
        ui.avatarWrapper.classList.add('shake');
        document.body.classList.add('flash-error');
        setTimeout(() => {
            ui.avatarWrapper.classList.remove('shake');
            document.body.classList.remove('flash-error');
        }, 500);

        // Khóa tất cả các nút trả lời để ngăn việc bấm tiếp khi chưa next câu
        document.querySelectorAll('.response-btn').forEach(b => {
             b.disabled = true;
             b.style.opacity = '0.5';
        });
        
        showModal(false, response.feedback);
    }
}

function showModal(isSuccess, msg) {
    ui.feedbackModal.classList.add('active');
    if(isSuccess) {
        ui.feedbackIcon.className = 'icon-success';
        ui.feedbackIcon.textContent = '✓';
        ui.feedbackTitle.textContent = 'Tuyệt vời!';
    } else {
        ui.feedbackIcon.className = 'icon-error';
        ui.feedbackIcon.textContent = '✕';
        ui.feedbackTitle.textContent = 'Chưa phù hợp';
    }
    ui.feedbackText.textContent = msg;
}

function handleNextTransition() {
    ui.feedbackModal.classList.remove('active');
    
    // Logic mới: Đã chấm dứt câu hỏi này. Không cho tính điểm khi qua câu mới nữa dù sai hay đúng.
    // Xóa hàm if bắt làm lại
    
    // Tiến sang câu tiếp theo
    currentQuestionInLevel++;
    if (currentQuestionInLevel >= activeScenarios[currentLevel].length) {
        currentLevel++;
        currentQuestionInLevel = 0;
        
        if (currentLevel >= activeScenarios.length) {
            finishGame();
        } else {
            updateUIForLevel();
            loadQuestion();
        }
    } else {
        loadQuestion();
    }
}

function finishGame() {
    ui.progressBar.style.width = '100%';
    showScreen(ui.result);
    ui.finalScore.textContent = `${totalScore}/${getTotalQuestions()}`;
    
    const percentage = totalScore / getTotalQuestions();
    let msg = "";
    if (percentage === 1) msg = "Đẳng cấp MASTER! Bạn đã xử lý mỹ mãn mọi lần tương tác.";
    else if (percentage >= 0.7) msg = "Quản lý giỏi! Bạn có kỹ năng nhận diện DISC tốt và đã làm khách hàng vui vẻ.";
    else if (percentage >= 0.5) msg = "Chuyên viên Khá! Tuy nhiên nhiều khách hàng đã cáu gắt vì bạn chọn sai đáp án quá nhiều lần.";
    else msg = "Thực tập sinh! Bạn đã làm hỏng rất nhiều cuộc giao tiếp. Cần rèn luyện lại từ đầu.";
    
    ui.finalMessage.textContent = msg;
}

// --- SKILLS IMPLEMENTATION ---
function useHintSkill() {
    const scenario = activeScenarios[currentLevel][currentQuestionInLevel];
    alert(`💡 GỢI Ý PHÂN TÍCH:\n\n${scenario.hint}`);
    
    ui.btnHint.disabled = true;
    ui.btnHint.querySelector('.skill-cost').textContent = "(Đã Dùng)";
}

function use5050Skill() {
    if(ui.phase1.classList.contains('active')) {
        const scenario = activeScenarios[currentLevel][currentQuestionInLevel];
        const wrongOptions = Array.from(ui.discOptions).filter(btn => btn.dataset.type !== scenario.correctType);
        
        const toHide = wrongOptions.sort(() => 0.5 - Math.random()).slice(0, 2);
        toHide.forEach(btn => {
            btn.style.display = 'none';
        });

        ui.btn5050.disabled = true;
        ui.btn5050.querySelector('.skill-cost').textContent = "(Đã Dùng)";
    } else {
        alert("Kỹ năng này chỉ dùng hiệu quả ở Phân tích DISC (Bước 1).");
    }
}

function useTimeSkill() {
    if(TIME_LIMITS[currentLevel] <= 0) {
        alert("Tầng này chưa có áp lực thời gian!");
        return;
    }
    
    timeLeft += 15; 
    const limit = TIME_LIMITS[currentLevel] + 15; 
    const percentage = (timeLeft / limit) * 100;
    ui.timerBar.style.width = `${percentage}%`;
    ui.timerBar.style.backgroundColor = '#10B981'; 
    
    ui.btnTime.disabled = true;
    ui.btnTime.querySelector('.skill-cost').textContent = "(Đã Dùng)";
}

// Bắt đầu game
init();
