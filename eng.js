// ===========================================
// LOGIC DARK MODE (TỪ meun.txt)
// Phải chạy trước để tránh màn hình bị "chớp"
// ===========================================
// Load saved theme
const currentMode = localStorage.getItem('theme') || 'light';
if (currentMode === 'dark') {
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
}

// ===========================================
// CÀI ĐẶT QUIZ (MỚI)
// ===========================================
const REVIEW_INTERVAL = 5; // Ôn lại câu sai sau 5 câu đúng (X = 5)

// Biến toàn cục cho Quiz Từ Vựng
let correctWordCount = 0, incorrectWordCount = 0, originalWordDeckLength = 0;
let wordMistakePile = [], newCorrectWordCounter = 0;

// Biến toàn cục cho Quiz Số Đếm
let correctNumberCount = 0, incorrectNumberCount = 0, originalNumberDeckLength = 0;
let numberMistakePile = [], newCorrectNumberCounter = 0;


// ===========================================
// DỮ LIỆU TỪ VỰNG TỪ TẤT CẢ CÁC UNIT
// ===========================================
const vocabularyData = {
    // === GRADE 12 ===
    greenLife: [
        { en: "inherit (v)", vi: "thừa kế", ipa: "/ɪnˈher.ɪt/" },
        { en: "orchard (n)", vi: "vườn cây ăn quả", ipa: "/ˈɔːtʃəd/" },
        { en: "meadow (n)", vi: "đồng cỏ", ipa: "/ˈmɛdoʊ/" },
        { en: "captivity (n)", vi: "sự giam cầm", ipa: "/kæpˈtɪv.ə.ti/" },
        { en: "biodegradable (adj)", vi: "phân hủy sinh học", ipa: "/ˌbaɪoʊdɪˈɡreɪdəbl/" },
        { en: "contamination (n)", vi: "sự ô nhiễm", ipa: "/kənˌtæmɪˈneɪʃn/" },
        { en: "irreparable (adj)", vi: "không thể sửa chữa/bù đắp", ipa: "/ɪˈrɛpərəbl/" },
        { en: "breeding (n)", vi: "sinh sản", ipa: "/ˈbriːdɪŋ/" },
        { en: "thriving (adj)", vi: "phát triển mạnh", ipa: "/ˈθraɪvɪŋ/" },
        { en: "aggressive (adj)", vi: "hung hăng", ipa: "/əˈɡresɪv/" },
        { en: "blizzard (n)", vi: "bão tuyết", ipa: "/ˈblɪzəd/" },
        { en: "drought (n)", vi: "hạn hán", ipa: "/draʊt/" },
        { en: "hurricane (n)", vi: "bão lớn", ipa: "/ˈhʌrɪkən/" },
        { en: "tsunami (n)", vi: "sóng thần", ipa: "/tsuːˈnɑːmi/" },
        { en: "wildfire (n)", vi: "cháy rừng", ipa: "/ˈwaɪld.faɪər/" },
        { en: "outnumber (v)", vi: "đông hơn", ipa: "/aʊtˈnʌmbər/" },
        { en: "upturn (n)", vi: "sự cải thiện", ipa: "/ˈʌptɜːrn/" },
        { en: "trigger (v)", vi: "kích hoạt", ipa: "/ˈtrɪɡə(r)/" },
        { en: "for one’s sake (n)", vi: "vì lợi ích", ipa: "/seɪk/" },
        { en: "consistent (adj)", vi: "nhất quán", ipa: "/kənˈsɪstənt/" },
        { en: "harness (v)", vi: "khai thác", ipa: "/ˈhɑːnɪs/" },
        { en: "viable (adj)", vi: "khả thi", ipa: "/ˈvaɪəbl/" },
        { en: "disposable (adj)", vi: "sử dụng một lần", ipa: "/dɪˈspəʊzəbl/" },
        { en: "insulation (n)", vi: "vật liệu cách nhiệt", ipa: "/ˌɪnsjʊˈleɪʃən/" },
        { en: "boycott (v)", vi: "tẩy chay", ipa: "/ˈbɔɪ.kɒt/" },
        { en: "conscious (adj)", vi: "có ý thức", ipa: "/ˈkɒnʃəs/" },
        { en: "incentive (n)", vi: "sự khuyến khích", ipa: "/ɪnˈsentɪv/" },
        { en: "decompose (v)", vi: "phân hủy", ipa: "/ˌdiː.kəmˈpəʊz/" },
        { en: "take away (n)", vi: "mua mang về", ipa: "/teɪk əˈweɪ/" },
        { en: "leftover (n)", vi: "thức ăn thừa", ipa: "/ˈleftəʊvə(r)/" },
        { en: "vending (n)", vi: "máy bán hàng tự động", ipa: "/ˈven.dɪŋ/" },
        { en: "in the long run (idiom)", vi: "lâu dài", ipa: "/ɪn ðiː lɒŋ rʌn/" }
    ],
    ai: [
        { en: "proficiency (n)", vi: "sự thành thạo", ipa: "/prə'fi∫nsi/" },
        { en: "effortlessly (adv)", vi: "dễ dàng", ipa: "/ˈef.ət.ləs.li/" },
        { en: "guided (adj)", vi: "có người hướng dẫn", ipa: "/ɡaɪd/" },
        { en: "provoke (v)", vi: "khiêu khích/kích thích", ipa: "/prəˈvəʊk/" },
        { en: "activate (v)", vi: "kích hoạt", ipa: "/ˈæktɪveɪt/" },
        { en: "imitate (v)", vi: "bắt chước", ipa: "/ˈɪmɪteɪt/" },
        { en: "obsolete (adj)", vi: "cổ xưa, lỗi thời", ipa: "/ˌɒb.səlˈiːt/" },
        { en: "tedious (adj)", vi: "chán ngắt, tẻ nhạt", ipa: "/ˈtiːdiəs/" },
        { en: "disinformation (n)", vi: "thông tin sai sự thật", ipa: "/ˌdɪsˌɪnfəˈmeɪʃn/" },
        { en: "humanoid robot (n.phr)", vi: "robot hình người", ipa: "/ˈhjuːmənɔɪd ˈrəʊbɒt/" },
        { en: "domestic household robot (n.phr)", vi: "robot gia đình", ipa: "/dəˈmɛstɪk ˈhaʊshəʊld ˈrəʊbɒt/" },
        { en: "algorithm (n)", vi: "thuật toán", ipa: "/ˈælɡərɪðəm/" },
        { en: "assembly (n)", vi: "việc lắp ráp", ipa: "/əˈsembli/" },
        { en: "diet tracker (n)", vi: "công cụ theo dõi chế độ ăn uống", ipa: "/daɪət ˈtrækə/" },
        { en: "swipe (v)", vi: "vuốt", ipa: "/swaɪp/" },
        { en: "sync (v)", vi: "đồng bộ hóa", ipa: "/sɪŋk/" },
        { en: "accessories (n)", vi: "phụ kiện", ipa: "/əkˈsɛsəriz/" },
        { en: "interface (n)", vi: "giao diện", ipa: "/ˈɪntəfeɪs/" },
        { en: "configure (v)", vi: "cấu hình", ipa: "/kənˈfɪɡjʊə/" },
        { en: "optimize (v)", vi: "tối ưu hóa", ipa: "/ˈɑːptɪmaɪz/" },
        { en: "biased (adj)", vi: "thiên vị", ipa: "/ˈbaɪəst/" },
        { en: "fine-tune (v)", vi: "tinh chỉnh", ipa: "/ˌfaɪnˈtjuːn/" },
        { en: "get around to (phr.v)", vi: "dành thời gian cho", ipa: "/ɡɛt əˈraʊnd tuː/" }
    ],
    urbanisation: [
        { en: "necessity (n)", vi: "nhu cầu thiết yếu", ipa: "/nəˈsesəti/" },
        { en: "relocate (v)", vi: "di chuyển", ipa: "/ˌriːləʊˈkeɪt/" },
        { en: "hub (n)", vi: "trung tâm", ipa: "/hʌb/" },
        { en: "soar (v)", vi: "tăng vọt", ipa: "/ˈsɔːrɪŋ/" },
        { en: "come down with (v)", vi: "bị bệnh", ipa: "/kʌm daʊn wɪð/" },
        { en: "sanitation (n)", vi: "vệ sinh", ipa: "/ˌsænɪˈteɪʃn/" },
        { en: "well-mannered (adj)", vi: "lịch sự", ipa: "/ˌwel ˈmænəd/" },
        { en: "megacity (n)", vi: "siêu đô thị", ipa: "/ˈmeɡəsɪti/" }
    ],
    lifelongLearning: [
        { en: "in-demand (adj)", vi: "có nhu cầu", ipa: "/ɪn dɪˈmɑːnd/" },
        { en: "self-discipline (n)", vi: "tính kỷ luật, tự giác", ipa: "/ˌself ˈdɪsəplɪn/" },
        { en: "aggressive (adj)", vi: "quyết liệt", ipa: "/əˈɡresɪv/" },
        { en: "growth mindset (n.p)", vi: "tư duy phát triển", ipa: "/ˌɡrəʊθ ˈmaɪndset/" },
        { en: "retain (v)", vi: "giữ được, nhớ được", ipa: "/rɪˈteɪn/" },
        { en: "tutorial (n)", vi: "bài hướng dẫn", ipa: "/tjuːˈtɔːriəl/" },
        { en: "track (v)", vi: "theo dõi", ipa: "/træk/" },
        { en: "pace (n)", vi: "tốc độ, nhịp độ", ipa: "/peɪs/" },
        { en: "time-consuming (adj)", vi: "mất nhiều thời gian", ipa: "/ˈtaɪm kənsjuːmɪŋ/" },
        { en: "set aside (phr.v)", vi: "để dành", ipa: "/sɛt əˈsaɪd/" },
        { en: "lucrative (adj)", vi: "sinh lời", ipa: "/ˈluːkrətɪv/" },
        { en: "justification (n)", vi: "sự biện minh, căn cứ", ipa: "/ˌdʒʌstɪfɪˈkeɪʃn/" },
        { en: "glitch (n)", vi: "sự cố", ipa: "/ɡlɪtʃ/" },
        { en: "troubleshooting (n)", vi: "sự cố", ipa: "/ˈtrʌblˌʃuːtɪŋ/" },
        { en: "proactive (adj)", vi: "chủ động", ipa: "/prəʊˈæktɪv/" },
        { en: "insight (n)", vi: "sự sâu sắc", ipa: "/ˈɪnsaɪt/" },
        { en: "internship (n)", vi: "thực tập sinh", ipa: "/ˈɪntɜːnʃɪp/" },
        { en: "on-the-job training (n.phr)", vi: "đào tạo tại chỗ", ipa: "/ɒn ðə dʒɒb ˈtreɪnɪŋ/" },
        { en: "brush up (phr.v)", vi: "ôn lại", ipa: "/brʌʃ ʌp/" },
        { en: "well-rounded (adj)", vi: "toàn diện", ipa: "/ˌwel ˈraʊn.dɪd/" },
        { en: "school -leaver (n)", vi: "ra trường", ipa: "/ˌskuːlˈliː.vər/" },
        { en: "cram for (phr.v)", vi: "nhồi nhét để thi", ipa: "/kræm fɔr/" },
        { en: "commence (v)", vi: "bắt đầu", ipa: "/kəˈmɛns/" },
        { en: "trick (n)", vi: "mẹo/thủ thuật", ipa: "/trɪk/" },
        { en: "tailor (v)", vi: "điều chỉnh theo nhu cầu", ipa: "/ˈteɪ.lɚ/" },
        { en: "extensively (adv)", vi: "rộng rãi", ipa: "/ɪkˈstɛnsɪvli/" },
        { en: "eligible (adj)", vi: "đủ điều kiện", ipa: "/ˈelɪdʒəbl/" }
    ],
    lifeStories: [
        { en: "itinerary (n)", vi: "lịch trình", ipa: "/aɪˈtɪnərəri/" },
        { en: "a blessing in disguise (idiom)", vi: "trong cái rủi có cái may", ipa: "/bi e 'blesɪŋ ın dıs'gaız/" },
        { en: "go round in circles (idiom)", vi: "vòng vo, phí thời gian", ipa: "/ɡoʊ raʊnd ɪn ˈsɜ:rkəlz/" },
        { en: "look/feel like a million bucks (idiom)", vi: "đáng giá nghìn vàng", ipa: "/lʊk/fiːl laɪk ə ˈmɪljən bʌks/" },
        { en: "bent out of shape (idiom)", vi: "giận tím người", ipa: "/bent aʊt ʌv ʃeɪp/" },
        { en: "expose (v)", vi: "phơi ra, bày ra", ipa: "/ɪkˈspəʊz/" },
        { en: "put on an act (phrase)", vi: "giả vờ", ipa: "/pʊt ɒn ən ækt/" },
        { en: "glory (n)", vi: "sự vinh quang, danh tiếng", ipa: "/ˈɡlɔːri/" },
        { en: "furious (adj)", vi: "giận dữ", ipa: "/ˈfjʊə.ri.əs/" },
        { en: "simultaneous (adj)", vi: "đồng thời", ipa: "/ˌsɪm.əlˈteɪ.ni.əs/" },
        { en: "make it on a sports team (phr)", vi: "được chọn vào đội thể thao", ipa: "/meɪk ɪt ɒn ə spɔːrts tiːm/" },
        { en: "tremendous (adj)", vi: "to lớn", ipa: "/trəˈmendəs/" },
        { en: "account (n)", vi: "sự tường thuật", ipa: "/əˈkaʊnt/" },
        { en: "surgeon (n)", vi: "bác sĩ phẫu thuật", ipa: "/ˈsɜːdʒən/" },
        { en: "soldier (n)", vi: "lính, chiến sĩ", ipa: "/ˈsəʊldʒə(r)/" },
        { en: "devote (v)", vi: "cống hiến", ipa: "/dɪˈvəʊt/" },
        { en: "biological (adj)", vi: "thuộc về sinh học", ipa: "/ˌbaɪ.əˈlɒdʒ.ɪ.kəl/" },
        { en: "adoption (n)", vi: "nhận con nuôi", ipa: "/əˈdɒp.ʃən/" },
        { en: "drop out (phr.v)", vi: "bỏ học", ipa: "/drɑːp/" },
        { en: "cutting-edge (adj)", vi: "tiên tiến", ipa: "/ˌkʌt.ɪŋ ˈedʒ/" },
        { en: "genius (n)", vi: "thiên tài", ipa: "/ˈdʒiːniəs/" },
        { en: "dedicated (adj)", vi: "tận tụy", ipa: "/ˈdedɪkeɪtɪd/" },
        { en: "on top of the world (idiom)", vi: "cực hạnh phúc", ipa: "/ɒn tɒp əv ðiː wɜːld/" }
    ],
    career: [
        { en: "live up to (phr.v)", vi: "đáp ứng mong đợi", ipa: "/lɪv ʌp tuː/" },
        { en: "go in for (phr.v)", vi: "tham gia vào", ipa: "/ɡəʊ ɪn fɔːr/" },
        { en: "take into account (idiom)", vi: "quan tâm đến", ipa: "/teɪk/ /ˈɪntuː/ /əˈkaʊnt/" },
        { en: "specialty (n)", vi: "chuyên môn", ipa: "/ˈspeʃ.əl.ti/" },
        { en: "barista (n)", vi: "nhân viên pha chế", ipa: "/bəˈriːstə/" },
        { en: "obsolete (adj)", vi: "lỗi thời", ipa: "/ˌɒb.səlˈiːt/" },
        { en: "self-employed (adj)", vi: "tự kinh doanh", ipa: "/ˌself.ɪmˈplɔɪd/" },
        { en: "recruiter (n)", vi: "nhà tuyển dụng", ipa: "/rɪˈkruː.tər/" },
        { en: "catch up on (phr.v)", vi: "làm bù một việc gì đó", ipa: "/kætʃ ʌp ɒn/" },
        { en: "put on (phr.v)", vi: "tổ chức (sự kiện)", ipa: "/pʊt/" },
        { en: "socialize (v)", vi: "giao lưu kết bạn", ipa: "/ˈsəʊ.ʃəl.aɪz/" },
        { en: "bring up (phr.v)", vi: "bàn bạc, thảo luận", ipa: "/brɪŋ/" },
        { en: "beautician (n)", vi: "chuyên viên làm đẹp", ipa: "/bjuːˈtɪʃn/" },
        { en: "trustworthy (adj)", vi: "đáng tin cậy", ipa: "/ˈtrʌstwɜːði/" },
        { en: "assertive (adj)", vi: "quyết đoán", ipa: "/əˈsɜːrtɪv/" },
        { en: "argumentative (adj)", vi: "thích tranh luận", ipa: "/ɑːrɡjuˈmentətɪv/" },
        { en: "compassionate (adj)", vi: "thương cảm, từ bi", ipa: "/kəmˈpæʃənət/" },
        { en: "conscientious (adj)", vi: "tận tâm", ipa: "/kɑːnʃiˈenʃəs/" },
        { en: "considerate (adj)", vi: "ân cần, chu đáo", ipa: "/kənˈsɪdərət/" },
        { en: "diligent (adj)", vi: "siêng năng", ipa: "/ˈdɪlɪdʒənt/" },
        { en: "gregarious (adj)", vi: "thích giao du", ipa: "/ɡrɪˈɡeriəs/" },
        { en: "intolerant (adj)", vi: "không khoan dung", ipa: "/ɪnˈtɒl.ər.ənt/" },
        { en: "observant (adj)", vi: "tinh mắt, hay quan sát", ipa: "/əbˈzɜːvənt/" },
        { en: "objective (adj)", vi: "khách quan", ipa: "/əbˈdʒektɪv/" },
        { en: "resourceful (adj)", vi: "tháo vát", ipa: "/rɪˈsɔːsfl/" },
        { en: "reserved (adj)", vi: "dè dặt", ipa: "/rɪˈzɜːvd/" },
        { en: "spontaneous (adj)", vi: "tự nhiên, tự phát", ipa: "/spɒnˈteɪ.ni.əs/" },
        { en: "bad-mannered (adj)", vi: "thô lỗ", ipa: "/ˌbædˈmænərd/" },
        { en: "light-hearted (adj)", vi: "vui vẻ, vô tư", ipa: "/ˌlaɪtˈhɑːrtɪd/" },
        { en: "thick-skinned (adj)", vi: "mặt dày, trơ", ipa: "/ˌθɪkˈskɪnd/" },
        { en: "single-minded (adj)", vi: "quyết tâm, chuyên tâm", ipa: "/sɪŋɡl ˈmaɪndɪd/" },
        { en: "persistence (n)", vi: "kiên trì", ipa: "/pəˈsɪs.təns/" },
        { en: "manual (adj)", vi: "bằng tay chân", ipa: "/ˈmænjuəl/" },
        { en: "agility (n)", vi: "sự nhanh nhẹn", ipa: "/əˈdʒɪləti/" },
        { en: "ecstatic (adj)", vi: "vô cùng hạnh phúc", ipa: "/ɪkˈstætɪk/" },
        { en: "competence (n)", vi: "năng lực", ipa: "/ˈkɑːmpɪtəns/" },
        { en: "astonished (adj)", vi: "ngạc nhiên", ipa: "/əˈstɒnɪʃt/" }
    ],
    theWorldOfWork: [
        { en: "put up (phr.v)", vi: "thể hiện", ipa: "/pʊt/ /ʌp/" },
        { en: "follow in someone's footsteps (idiom)", vi: "noi theo/nối nghiệp", ipa: "/ˈfɒl.əʊ ɪn ˈfʊt.step/" },
        { en: "review (n)", vi: "đánh giá/ nhận xét", ipa: "/rɪˈvjuː/" },
        { en: "casual (adj)", vi: "theo thời vụ, tạm thời", ipa: "/ˈkæʒuəl/" },
        { en: "hospitality industry (n.p)", vi: "ngành công nghiệp khách sạn", ipa: "/ˌhɒs.pɪˈtæl.ə.ti ˈɪn.də.stri/" },
        { en: "multitask (v)", vi: "làm nhiều việc cùng lúc", ipa: "/ˌmʌltiˈtɑːsk/" },
        { en: "mentor (n)", vi: "người dẫn dắt", ipa: "/ˈmentɔː(r)/" },
        { en: "nine to five (adj)", vi: "liên quan đến việc văn phòng", ipa: "/naɪn tə faɪv/" },
        { en: "outing (n)", vi: "chuyến đi chơi", ipa: "/ˈaʊtɪŋ/" },
        { en: "perk (n)", vi: "phúc lợi, ưu đãi", ipa: "/pɜːk/" },
        { en: "put someone up to (phr.v)", vi: "xúi giục ai làm gì", ipa: "/pʊt ˈsʌmwʌn ʌp tə/" },
        { en: "put sb off (phr.v)", vi: "làm ai đó mất hứng", ipa: "/pʊt sʌmbədi ɔf/" },
        { en: "adolescence (n)", vi: "tuổi vị thành niên", ipa: "/ˌædəˈlesns/" },
        { en: "visualise (v)", vi: "hình dung", ipa: "/ˈvɪʒuəˌlaɪz/" },
        { en: "output (n)", vi: "sản lượng", ipa: "/ˈaʊtpʊt/" },
        { en: "get down to (phr.v)", vi: "bắt tay vào", ipa: "/ɡɛt daʊn tuː/" },
        { en: "burn out (phr.v)", vi: "kiệt sức", ipa: "/bɜrn aʊt/" }
    ],
    culture: [
        { en: "assimilation (n)", vi: "đồng hóa", ipa: "/əˌsɪməˈleɪʃn/" },
        { en: "stereotype (n)", vi: "khuôn mẫu", ipa: "/ˈsteriətaɪp/" },
        { en: "dominant (adj)", vi: "chiếm ưu thế", ipa: "/ˈdɒmɪnənt/" },
        { en: "indigenous (adj)", vi: "bản địa", ipa: "/ɪnˈdɪdʒənəs/" },
        { en: "embrace (v)", vi: "đón nhận", ipa: "/ɪmˈbreɪs/" },
        { en: "privilege (n)", vi: "đặc quyền", ipa: "/ˈprɪvəlɪdʒ/" },
        { en: "exploitive (adj)", vi: "bóc lột", ipa: "/ɪkˈsplɔɪtɪv/" },
        { en: "obligation (n)", vi: "nghĩa vụ", ipa: "/ˌɒblɪˈɡeɪʃn/" },
        { en: "dynamic (adj)", vi: "năng động", ipa: "/daɪˈnæmɪk/" },
        { en: "booth (n)", vi: "gian hàng", ipa: "/buːð/" },
        { en: "cross-cultural (adj)", vi: "đa văn hóa", ipa: "/ˌkrɒsˈkʌl.tʃər.əl/" },
        { en: "captivate (v)", vi: "thu hút", ipa: "/ˈkæp.tɪ.veɪt/" },
        { en: "stall (n)", vi: "quầy hàng", ipa: "/stɔːl/" },
        { en: "stunning (adj)", vi: "tuyệt đẹp", ipa: "/ˈstʌn.ɪŋ/" },
        { en: "taboo (adj)", vi: "cấm kỵ", ipa: "/təˈbuː/" },
        { en: "disgusting (adj)", vi: "kinh tởm", ipa: "/dɪsˈɡʌstɪŋ/" },
        { en: "bargain (v)", vi: "mặc cả", ipa: "/ˈbɑːɡən/" },
        { en: "baby shower (n.phr)", vi: "buổi tiệc cho bé", ipa: "/ˈbeɪbi ˈʃaʊə/" },
        { en: "coming of age celebration (n.phr)", vi: "lễ kỷ niệm tuổi trưởng thành", ipa: "/ˈkʌmɪŋ əv eɪdʒ ˌsɛlɪˈbreɪʃən/" },
        { en: "feast (n)", vi: "buổi tiệc lớn", ipa: "/fiːst/" },
        { en: "ritual (n)", vi: "nghi thức", ipa: "/ˈrɪtʃuəl/" },
        { en: "adorn (v)", vi: "trang trí", ipa: "/əˈdɔːn/" },
        { en: "partake (v)", vi: "tham gia", ipa: "/pɑːˈteɪk/" },
        { en: "assemble (v)", vi: "tụ tập lại", ipa: "/əˈsembl/" },
        { en: "attire (n)", vi: "trang phục", ipa: "/əˈtaɪə(r)/" }
    ],
    media: [
        { en: "disseminate (v)", vi: "truyền bá", ipa: "/dɪˈsemɪneɪt/" },
        { en: "disguise (v)", vi: "ngụy trang", ipa: "/dɪsˈɡaɪz/" },
        { en: "distort (v)", vi: "bóp méo", ipa: "/dɪˈstɔːrt/" },
        { en: "flatter (v)", vi: "tâng bốc", ipa: "/ˈflætə/" },
        { en: "mislead (v)", vi: "lừa dối", ipa: "/ˌmɪsˈliːd/" },
        { en: "genuine (v)", vi: "chân thật", ipa: "/ˈdʒenjuɪn/" },
        { en: "provocative (adj)", vi: "khiêu khích", ipa: "/prəˈvɑːkətɪv/" },
        { en: "sarcastic (v)", vi: "mỉa mai", ipa: "/sɑːˈkæs.tɪk/" },
        { en: "obsession (n)", vi: "sự ám ảnh", ipa: "/əbˈseʃn/" },
        { en: "facilitate (v)", vi: "tạo điều kiện", ipa: "/fəˈsɪlɪteɪt/" },
        { en: "childish (adj)", vi: "trẻ con, ấu trĩ", ipa: "/ˈtʃaɪl.dɪʃ/" },
        { en: "podcast (n)", vi: "tệp âm thanh", ipa: "/ˈpɒdkɑːst/" },
        { en: "anonymous (adj)", vi: "ẩn danh", ipa: "/əˈnɒnɪməs/" },
        { en: "gossip (n)", vi: "sự tán gẫu, chuyện phiếm", ipa: "/ˈɡɒsɪp/" },
        { en: "self-esteem (n)", vi: "lòng tự tôn", ipa: "/ˌself ɪˈstiːm/" },
        { en: "guilty (adj)", vi: "có tội", ipa: "/ˈɡɪl.ti/" },
        { en: "malware (n)", vi: "phần mềm độc hại", ipa: "/ˈmælweə(r)/" },
        { en: "troll (n)", vi: "người đăng nội dung ác ý, phản cảm lên mạng", ipa: "/trɒl/" },
        { en: "bully (v)", vi: "bắt nạt", ipa: "/ˈbʊli/" },
        { en: "scam (n)", vi: "lừa đảo", ipa: "/skæm/" },
        { en: "billboard (n)", vi: "bảng quảng cáo", ipa: "/ˈbɪlbɔːd/" },
        { en: "flyer (n)", vi: "tờ rơi", ipa: "/ˈflaɪə(r)/" },
        { en: "millennia (n)", vi: "thiên niên kỷ", ipa: "/mɪˈlɛnɪə/" },
        { en: "utilize (v)", vi: "sử dụng", ipa: "/ˈjuːtɪlaɪz/" },
        { en: "news bulletin (n.phr)", vi: "bản tin", ipa: "/njuːz ˈbʊlɪtɪn/" },
        { en: "newsfeed (n)", vi: "bảng tin", ipa: "/ˈnjuːzfiːd/" },
        { en: "profile (n)", vi: "hồ sơ cá nhân", ipa: "/ˈprəʊfaɪl/" },
        { en: "fanbase (n)", vi: "fan hâm mộ", ipa: "/ˈfænbeɪs/" },
        { en: "misleading (adj)", vi: "hiểu lầm", ipa: "/ˌmɪsˈliːdɪŋ/" },
        { en: "outrageous (adj)", vi: "đắt đỏ", ipa: "/aʊtˈreɪdʒəs/" },
        { en: "sloppy (adj)", vi: "thiếu cẩn thận", ipa: "/ˈslɒpi/" },
        { en: "grab (v)", vi: "nắm, bắt lấy", ipa: "/ɡræb/" },
        { en: "catchy (adj)", vi: "bắt tai", ipa: "/ˈkætʃi/" },
        { en: "constitute (v)", vi: "cấu tạo, cấu thành", ipa: "/ˈkɒnstɪtjuːt/" },
        { en: "awash (adj)", vi: "tràn ngập", ipa: "/əˈwɒʃ/" },
        { en: "bombard (v)", vi: "oanh tạc", ipa: "/bɒmˈbɑːrd/" },
        { en: "reputable (adj)", vi: "có uy tín", ipa: "/ˈrɛpjʊtəbl/" },
        { en: "newsworthy (adj)", vi: "đáng đưa tin", ipa: "/ˈnuːzwɜːrði/" },
        { en: "manipulate (v)", vi: "thao túng", ipa: "/məˈnɪp.jə.leɪt/" },
        { en: "tamper (v)", vi: "can thiệp", ipa: "/ˈtæmpər/" },
        { en: "instinct (n)", vi: "bản năng", ipa: "/ˈɪnstɪŋkt/" },
        { en: "ailment (n)", vi: "bệnh tật", ipa: "/ˈeɪlmənt/" },
        { en: "desperate (adj)", vi: "tuyệt vọng", ipa: "/ˈdespərət/" },
        { en: "hospitalize (v)", vi: "nhập viện", ipa: "/ˈhɒspɪtəˌlaɪz/" },
        { en: "deteriorate (v)", vi: "xấu đi", ipa: "/dɪˈtɪriəˌreɪt/" },
        { en: "vandalism (n)", vi: "phá hoại", ipa: "/ˈvæn.dəl.ɪ.zəm/" },
        { en: "underlying (adj)", vi: "cơ bản", ipa: "/ˌʌndərˈlaɪɪŋ/" },
        { en: "mainstream (adj)", vi: "chính thống", ipa: "/ˈmeɪn.striːm/" },
        { en: "shake off (phr.v)", vi: "loại bỏ", ipa: "/ʃeɪk ɒf/" },
        { en: "ill-advised (adj)", vi: "thiếu suy nghĩ", ipa: "/ˌɪl ədˈvaɪzd/" },
        { en: "affair (n)", vi: "vấn đề", ipa: "/əˈfɛr/" },
        { en: "backup (n)", vi: "dự phòng", ipa: "/ˈbækˌʌp/" },
        { en: "tongue-tied (adj)", vi: "líu lưỡi", ipa: "/ˈtʌŋˌtaɪd/" },
        { en: "rehearse (v)", vi: "tập dợt", ipa: "/rɪˈhɜːs/" },
        { en: "nostalgic (adj)", vi: "hoài niệm", ipa: "/nɒsˈtæl.dʒɪk/" },
        { en: "well-reviewed (adj)", vi: "được đánh giá cao", ipa: "/ˈwɛl rɪˌvjuːd/" },
        { en: "gripping (adj)", vi: "hấp dẫn", ipa: "/ˈɡrɪpɪŋ/" }
    ],
    conservation: [
        { en: "enclosure (n)", vi: "nhốt, rào lại", ipa: "/ɪnˈkləʊʒə(r)/" },
        { en: "poacher (n)", vi: "kẻ săn trộm", ipa: "/ˈpəʊ.tʃər/" },
        { en: "veterinarian (n)", vi: "bác sĩ thú y", ipa: "/ˌvet.ər.ɪˈneə.ri.ən/" },
        { en: "spawning ground (n.p)", vi: "nơi sinh sản", ipa: "/ˈspɔː.nɪŋ ˌɡraʊnd/" },
        { en: "occupancy (n)", vi: "sức chứa", ipa: "/ˈɒk.jə.pən.si/" }
    ],
    outIntoTheWorld: [
        { en: "belongings (n)", vi: "đồ dùng cá nhân", ipa: "/bɪˈlɒŋɪŋ/" },
        { en: "discreet (adj)", vi: "thận trọng, kín đáo", ipa: "/dɪˈskriːt/" },
        { en: "pick up (phr v)", vi: "học (ngôn ngữ hoặc kỹ năng)", ipa: "/pɪk ʌp/" },
        { en: "complimentary (adj)", vi: "miễn phí", ipa: "/ˌkɒm.plɪˈmen.tər.i/" },
        { en: "swipe (v)", vi: "quẹt (thẻ)", ipa: "/swaɪp/" },
        { en: "cable car (n.p)", vi: "cáp treo", ipa: "/ˈkeɪ.bəl ˌkɑːr/" }
    ],
    changeTheWorld: [
        { en: "march (v)", vi: "diễu hành", ipa: "/mɑːʧ/" },
        { en: "placard (n)", vi: "biểu ngữ", ipa: "/ˈplækɑːrd/" },
        { en: "viral (adj)", vi: "lan truyền nhanh", ipa: "/ˈvaɪrəl/" },
        { en: "staggering (adj)", vi: "đáng kinh ngạc", ipa: "/ˈstæɡərɪŋ/" },
        { en: "think up (phr.v)", vi: "nghĩ ra", ipa: "/θɪŋk ʌp/" },
        { en: "lifelike (adj)", vi: "giống như thật", ipa: "/ˈlaɪf.laɪk/" },
        { en: "intelligible (adj)", vi: "dễ hiểu", ipa: "" }
    ],
    health: [
        { en: "dairy product (n)", vi: "sản phẩm từ sữa", ipa: "/ˈderi ˈprɑːdəkt/" },
        { en: "fizzy drink (n)", vi: "đồ uống có ga", ipa: "/ˈfɪzi drɪŋk/" },
        { en: "poultry (n)", vi: "gia cầm", ipa: "/ˈpəʊltri/" },
        { en: "processed food (n)", vi: "thực phẩm chế biến sẵn", ipa: "/ˈprɑːsesd fuːd/" },
        { en: "saturated fat (n)", vi: "chất béo bão hòa", ipa: "/ˈsætʃəreɪtɪd fæt/" },
        { en: "fiber (n)", vi: "chất xơ", ipa: "/ˈfaɪ.bər/" },
        { en: "additive (n)", vi: "chất phụ gia", ipa: "/ˈædɪtɪvz/" },
        { en: "mineral (n)", vi: "khoáng chất", ipa: "/ˈmɪnərəl/" },
        { en: "preservative (n)", vi: "chất bảo quản", ipa: "/prɪˈzɜːrvətɪv/" },
        { en: "intensity (n)", vi: "cường độ", ipa: "/ɪnˈtensəti/" },
        { en: "thought-provoking (adj)", vi: "gợi suy nghĩ", ipa: "/ˈθɔːt prəvəʊkɪŋ/" },
        { en: "far-fetched (adj)", vi: "khó tin", ipa: "/ˌfɑːr ˈfetʃt/" },
        { en: "mind-blowing (adj)", vi: "kinh ngạc", ipa: "/ˌmaɪnd ˈbloʊɪŋ/" },
        { en: "half-hearted (adj)", vi: "không nhiệt tình", ipa: "/hæf ˈhɑːrtɪd/" },
        { en: "painkiller (n)", vi: "thuốc giảm đau", ipa: "/ˈpeɪnkɪlə(r)/" }
    ],
    holidaysAndTourism: [
        { en: "cabin (n)", vi: "nhà gỗ nhỏ", ipa: "/ˈkæbɪn/" },
        { en: "caravan (n)", vi: "xe du lịch (nhà di động)", ipa: "/ˈkær.ə.væn/" },
        { en: "soak up (phr.v)", vi: "hấp thụ", ipa: "/səʊk ʌp/" },
        { en: "pamper (v)", vi: "nuông chiều", ipa: "/ˈpæmpər/" },
        { en: "newsletter (n)", vi: "bản tin", ipa: "/ˈnjuːzlɛtər/" },
        { en: "go off (phr.v)", vi: "đi, rời đi", ipa: "/ɡəʊ ɒf/" }
    ],
    relationship: [
        { en: "adore (v)", vi: "yêu thích", ipa: "/əˈdɔː(r)/" },
        { en: "wary (adj)", vi: "cảnh giác", ipa: "/ˈweəri/" },
        { en: "nag (v)", vi: "cằn nhằn", ipa: "/næɡ/" },
        { en: "tease (v)", vi: "trêu chọc", ipa: "/tiz/" },
        { en: "tell sb off (phr.v)", vi: "mắng ai đó", ipa: "/tɛl ˈsʌmbədi ɒf/" },
        { en: "bring up (phr.v)", vi: "đưa ra", ipa: "/brɪŋ/" },
        { en: "like-minded (adj)", vi: "cùng suy nghĩ", ipa: "/laɪk ˈmaɪndɪd/" }
    ],
    problems: [
        { en: "alarmed (adj)", vi: "hoảng sợ", ipa: "/əˈlɑːmd/" },
        { en: "disillusioned (adj)", vi: "vỡ mộng", ipa: "/ˌdɪsɪˈluːʒənd/" },
        { en: "exasperated (adj)", vi: "bực tức", ipa: "/ɪɡˈzæspəreɪtɪd/" },
        { en: "humiliate (v)", vi: "sỉ nhục", ipa: "/hjuːˈmɪlɪeɪ/" },
        { en: "hysterical (adj)", vi: "cuồng loạn", ipa: "/hɪˈstɛrɪkəl/" },
        { en: "irritated (adj)", vi: "bị bực mình", ipa: "/ˈɪrɪteɪtɪd/" },
        { en: "stunned (adj)", vi: "sửng sốt", ipa: "/stʌnd/" },
        { en: "thrilled (adj)", vi: "rất vui mừng", ipa: "/θrɪld/" },
        { en: "upbeat (adj)", vi: "lạc quan", ipa: "/ˈʌpbiːt/" },
        { en: "confrontational (adj)", vi: "đối đầu", ipa: "/kɒnfrʌnˈteɪʃənəl/" },
        { en: "deter (v)", vi: "ngăn chặn", ipa: "/dɪˈtɜːr/" }
    ],
    peopleInHistory: [
        { en: "intellectual (adj)", vi: "trí tuệ", ipa: "/ˌɪntəˈlektʃuəl/" },
        { en: "indolent (adj)", vi: "lười biếng", ipa: "/ˈɪndələnt/" },
        { en: "playwright (n)", vi: "nhà viết kịch", ipa: "/ˈpleɪ.raɪt/" },
        { en: "depict (v)", vi: "miêu tả", ipa: "/dɪˈpɪkt/" },
        { en: "coin (v)", vi: "đặt tên", ipa: "/kɔɪn/" },
        { en: "extract (n)", vi: "đoạn trích", ipa: "/ˈekstrækt/" },
        { en: "showmanship (n)", vi: "kỹ năng trình diễn", ipa: "/ˈʃəʊmənʃɪp/" }
    ],
    liveAndLearn: [
        { en: "dissertation (n)", vi: "luận văn", ipa: "/ˌdɪsəˈteɪʃn/" },
        { en: "major (v)", vi: "học chuyên ngành", ipa: "/ˈmeɪdʒə(r)/" },
        { en: "dyslexia (n)", vi: "chứng khó đọc", ipa: "/dɪsˈleksiə/" },
        { en: "dyscalculia (n)", vi: "chứng khó tính toán", ipa: "/dɪsˈkælkjuːliə/" },
        { en: "autism (n)", vi: "tự kỷ", ipa: "/ˈɔːtɪzəm/" },
        { en: "lenient (adj)", vi: "khoan dung", ipa: "/ˈliːniənt/" },
        { en: "referee (n)", vi: "người giới thiệu", ipa: "/,refə'ri:/" }
    ],
    livingSpace: [
        { en: "estate (n)", vi: "bất động sản", ipa: "/ɪˈsteɪt/" },
        { en: "bustling (adj)", vi: "nhộn nhịp", ipa: "/ˈbʌs.lɪŋ/" },
        { en: "quaint (adj)", vi: "cổ kính", ipa: "/kweɪnt/" },
        { en: "picturesque (adj)", vi: "đẹp như tranh", ipa: "/ˌpɪktʃəˈresk/" },
        { en: "self-contained (adj)", vi: "khép kín", ipa: "/ˌsɛlf kənˈteɪnd/" },
        { en: "cramped (adj)", vi: "chật chội", ipa: "/kræmpt/" },
        { en: "preach (v)", vi: "giảng", ipa: "/priːtʃ/" },
        { en: "dormitory (n)", vi: "kí túc xá", ipa: "/ˈdɔːmətri/" },
        { en: "reassuring (adj)", vi: "đầy trấn an", ipa: "/ˌriːəˈʃʊrɪŋ/" },
        { en: "likewise (adv)", vi: "tương tự", ipa: "/ˈlaɪkwaɪz/" },
        { en: "mitigate (n)", vi: "giảm nhẹ", ipa: "/ˈmɪtɪɡeɪt/" }
    ],

    // === GRADE 11 ===
    generationGap: [
        { en: "go out of (adj)", vi: "lỗi mốt", ipa: "" },
        { en: "restate (v)", vi: "nhắc lại", ipa: "/ˌriːˈsteɪt/" },
        { en: "follow one’s dream (idiom)", vi: "theo đuổi ước mơ", ipa: "" },
        { en: "digital native (n)", vi: "người được sinh ra ở thời đại công nghệ và Internet", ipa: "/ˌdɪdʒ.ɪ.təl ˈneɪ.tɪv/" },
        { en: "take away (v.phr)", vi: "cất đi", ipa: "/teɪk əˈweɪ/" },
        { en: "centenarian (n)", vi: "người sống trên 100 tuổi", ipa: "/,senti'neəriən/" },
        { en: "toddler (n)", vi: "trẻ mới biết đi", ipa: "/ˈtɒd.lər/" },
        { en: "naughty (adj)", vi: "nghịch ngợm", ipa: "/ˈnɔːti/" },
        { en: "grow out of (phr v)", vi: "ngừng làm việc gì khi lớn lên", ipa: "/ɡrəʊ aʊt əv/" },
        { en: "live up to (phr v)", vi: "đúng", ipa: "/lɪv ʌp tuː/" },
        { en: "social strata (n)", vi: "các tầng lớp xã hội", ipa: "/ˈsəʊ.ʃəl ˈstrɑː.tə/" },
        { en: "powerless (adj)", vi: "bất lực", ipa: "/ˈpaʊə.ləs/" }
    ],
    ecologicalSystems: [
        { en: "glacier (n)", vi: "sông băng", ipa: "/ˈɡlæs.i.ər/" },
        { en: "hot spring (n)", vi: "suối nước nóng", ipa: "/hɒt sprɪŋ/" },
        { en: "bear (n)", vi: "chịu đựng", ipa: "/beə(r)/" },
        { en: "invasive (adj)", vi: "các loài xâm lấn", ipa: "/ɪnˈveɪ.sɪv/" },
        { en: "mangrove (n)", vi: "rừng ngập mặn", ipa: "/ˈmæŋ.ɡrəʊv/" }
    ],
    independentLife: [
        { en: "oversleep (v)", vi: "ngủ quên", ipa: "/ˌəʊvəˈsliːp/" },
        { en: "self-motivated (adj)", vi: "năng động", ipa: "/ˌself ˈməʊtɪveɪtɪd/" },
        { en: "get into the habit of (vp)", vi: "tạo thói quen", ipa: "/ɡet ˈɪn.tuː ðiː ˈhæb.ɪt əv/" },
        { en: "to-do-list (n)", vi: "danh sách việc cần làm", ipa: "/təˈduː ˌlɪst/" },
        { en: "the odd one out (idiom)", vi: "kẻ/ người khác biệt", ipa: "/ðiː ɒd wʌn aʊt/" },
        { en: "stand up to (phrasal verb)", vi: "đứng lên chống lại", ipa: "/stænd ʌp tu:/" },
        { en: "self-reliant (adj)", vi: "tự chủ", ipa: "/ˌself rɪˈlaɪənt/" },
        { en: "self-esteem (adj)", vi: "lòng tự trọng", ipa: "/ˌself ɪˈstiːm/" },
        { en: "deodorant (n)", vi: "chất khử mùi", ipa: "/diˈəʊ.dər.ənt/" },
        { en: "odor (n)", vi: "mùi", ipa: "/ˈəʊ.dər/" },
        { en: "odor (n)", vi: "mùi", ipa: "/ˈəʊ.dər/" },
        { en: "impulsive (adj)", vi: "bốc đồng", ipa: "/ɪmˈpʌl.sɪv/" },
        { en: "tricky (adj)", vi: "khó khăn", ipa: "/ˈtrɪk.i/" },
        { en: "apply pressure (vp)", vi: "sơ cứu ép tim", ipa: "/əˈplaɪ ˈpreʃ.ər/" }
    ],
    citiesOfTheFuture: [
        { en: "commuter (n)", vi: "người đi lại", ipa: "/kəˈmjuː.tər/" },
        { en: "wordy (adj)", vi: "dài dòng", ipa: "/ˈwɜː.di/" },
        { en: "hustle (v)", vi: "hối hả", ipa: "/ˈhʌs.əl/" },
        { en: "pedicab (n)", vi: "xích lô", ipa: "/ˈped.ɪ.kæb/" },
        { en: "fountain (n)", vi: "đài phun nước", ipa: "/ˈfaʊntən/" },
        { en: "refreshment (n)", vi: "giải khát", ipa: "/ri'fre∫mənt/" },
        { en: "beverage (n)", vi: "đồ uống", ipa: "/ˈbev.ər.ɪdʒ/" },
        { en: "yacht (n)", vi: "du thuyền", ipa: "/jɒt/" },
        { en: "cargo (n)", vi: "hàng hóa", ipa: "/ˈkɑː.ɡəʊ/" },
        { en: "self-catering (adj)", vi: "tự túc ăn uống", ipa: "/ˌselfˈkeɪ.tər.ɪŋ/" },
        { en: "transboundary (adj)", vi: "xuyên biên giới", ipa: "/trænzˈbaʊn.dər.i/" },
        { en: "cyborg (n)", vi: "người máy", ipa: "/ˈsaɪ.bɔːɡ/" },
        { en: "amenity (n)", vi: "tiện nghi", ipa: "/əˈmiː.nə.ti/" },
        { en: "metropolis (n)", vi: "đô thị", ipa: "/məˈtrɒp.əl.ɪs/" },
        { en: "evade (v)", vi: "trốn tránh", ipa: "/ɪˈveɪd/" },
        { en: "drone (n)", vi: "không người lái", ipa: "/drəʊn/" },
        { en: "hyperloop (n)", vi: "tàu siêu tốc chạy bằng cảm ứng điện từ", ipa: "/ˈhaɪpə(r) luːp/" },
        { en: "maglev train (n)", vi: "tàu đệm từ", ipa: "/ˈmæɡ.lev ˌtreɪn/" },
        { en: "desirable (adj)", vi: "đáng mơ ước", ipa: "/dɪˈzaɪə.rə.bəl/" },
        { en: "condo (n)", vi: "chung cư", ipa: "/ˈkɒn.dəʊ/" },
        { en: "tropical cyclone (np)", vi: "lốc xoáy nhiệt đới", ipa: "/ˈtrɒp.ɪ.kəl ˈsaɪ.kləʊn/" },
        { en: "catastrophe (n)", vi: "thảm họa", ipa: "/kəˈtæs.trə.fi/" },
        { en: "underprivileged (adj)", vi: "kém may mắn", ipa: "/ˌʌn.dəˈprɪv.əl.ɪdʒd/" },
        { en: "Come into", vi: "If someone comes into money, property, or a title, they receive it as a result of the death of a relation", ipa: "" },
        { en: "cynical (adj)", vi: "hoài nghi", ipa: "/ˈsɪn.ɪ.kəl/" },
        { en: "semi-detached (adj)", vi: "nhà liền kề", ipa: "/ˌsem.i.dɪˈtætʃt/" },
        { en: "terraced (adj)", vi: "nhà có bậc thang", ipa: "/ˈterəst/" },
        { en: "sedentary (adj)", vi: "ủy mị", ipa: "/ˈsed.ən.tər.i/" },
        { en: "vintage (adj)", vi: "cổ điển", ipa: "/ˈvɪn.tɪdʒ/" },
        { en: "suspension bridge (np)", vi: "cầu treo", ipa: "/səˈspen.ʃən ˌbrɪdʒ/" },
        { en: "reclaim (v)", vi: "đòi lại", ipa: "/rɪˈkleɪm/" },
        { en: "solitary (adj)", vi: "đơn độc", ipa: "/ˈsɒl.ɪ.tər.i/" },
        { en: "aspiration (n)", vi: "khát vọng", ipa: "/ˌæs.pɪˈreɪ.ʃən/" },
        { en: "unthinkable (adj)", vi: "không tưởng", ipa: "/ʌnˈθɪŋ.kə.bəl/" },
        { en: "cut off (vp)", vi: "xa nhà", ipa: "/ˈkʌt.ɒf/" },
        { en: "aristocracy (adj)", vi: "quý tộc", ipa: "/ˌær.ɪˈstɒk.rə.si/" },
        { en: "soak up (vp)", vi: "hòa mình", ipa: "/səʊk ʌp/" },
        { en: "gadget (n)", vi: "tiện ích", ipa: "/ˈɡædʒɪt/" },
        { en: "goat (adj)", vi: "tuyệt vời nhất mọi thời đại", ipa: "/ɡəʊt/" },
        { en: "stunt (n)", vi: "nguy hiểm", ipa: "/stʌnt/" },
        { en: "contagious (adj)", vi: "bệnh truyền nhiễm", ipa: "/kənˈteɪ.dʒəs/" },
        { en: "body clock (n)", vi: "đồng hồ sinh học", ipa: "/ˈbɒd.i ˌklɒk/" },
        { en: "insomnia (n)", vi: "bệnh mất ngủ", ipa: "/ɪnˈsɒm.ni.ə/" },
        { en: "treadmill (n)", vi: "máy chạy bộ", ipa: "/ˈtred.mɪl/" },
        { en: "lactose (n)", vi: "đường sữa", ipa: "/ˈlæk.təʊs/" },
        { en: "out of this word (idiom)", vi: "tuyệt vời, không còn lời để diễn tả", ipa: "" },
        { en: "pitch (n)", vi: "sân bóng đá", ipa: "/pɪtʃ/" },
        { en: "rink (n)", vi: "sân trượt", ipa: "/rɪŋk/" },
        { en: "soundproof (n)", vi: "cách âm", ipa: "/ˈsaʊnd.pruːf/" },
        { en: "state-of-the-art (adj)", vi: "tiên tiến, hiện đại", ipa: "/ˌsteɪt.əv.ðiːˈɑːt/" },
        { en: "proceed (n)", vi: "doanh thu", ipa: "/ˈprəʊ.siːdz/" },
        { en: "bungalow (n)", vi: "nhà một tầng, biệt lập", ipa: "/ˈbʌŋɡələʊ/" },
        { en: "detached (adj)", vi: "biệt lập", ipa: "/dɪˈtætʃt/" },
        { en: "conservatory (n)", vi: "nhà kính", ipa: "/kənˈsɜː.və.tər.i/" },
        { en: "dilapidated (adj)", vi: "xuống cấp", ipa: "/dɪˈlæp.ɪ.deɪ.tɪd/" },
        { en: "contemporary (adj)", vi: "hiện đại", ipa: "/kənˈtemprəri/" },
        { en: "estate (n)", vi: "tương tự", ipa: "/ɪˈsteɪt/" },
        { en: "stackable (adj)", vi: "xếp chồng lên nhau", ipa: "/ˈstæk.ə.bəl/" },
        { en: "bunk (n)", vi: "giường tầng", ipa: "/bʌŋk/" },
        { en: "dump (v)", vi: "đặt", ipa: "/dʌmp/" },
        { en: "splendor (n)", vi: "vẻ huy hoàng", ipa: "/ˈsplen.dər/" },
        { en: "thoughtfulness (n)", vi: "sự chu đáo", ipa: "/ˈθɔːt.fəl.nəs/" },
        { en: "psychiatric (adj)", vi: "tâm thần", ipa: "/ˌsaɪ.kiˈæt.rɪk/" },
        { en: "ask out (phr v)", vi: "rủ đi chơi", ipa: "/ɑːsk aʊt/" },
        { en: "avid (adj)", vi: "khao khát", ipa: "/ˈævɪd/" },
        { en: "odd (adj)", vi: "kỳ quặc", ipa: "/ɒd/" },
        { en: "evident (adj)", vi: "rõ ràng", ipa: "/ˈevɪdənt/" },
        { en: "apathetic (adj)", vi: "thờ ơ", ipa: "/ˌæp.əˈθet.ɪk/" },
        { en: "lethargic (adj)", vi: "lười biếng", ipa: "/ləˈθɑː.dʒɪk/" },
        { en: "deliberately (adv)", vi: "cố tình", ipa: "/dɪˈlɪb.ər.ət.li/" },
        { en: "originality (n)", vi: "sự độc đáo", ipa: "/əˌrɪdʒ.ənˈæl.ə.ti/" },
        { en: "masculine (n)", vi: "nam tính", ipa: "/ˈmæs.kjə.lɪn/" },
        { en: "feminine (adj)", vi: "nữ tính", ipa: "/ˈfemənɪn/" },
        { en: "vandalism (n)", vi: "phá hoại", ipa: "/ˈvæn.dəl.ɪ.zəm/" },
        { en: "drab (adj)", vi: "buồn tẻ", ipa: "/dræb/" },
        { en: "blunt (adj)", vi: "nói thẳng", ipa: "/blʌnt/" },
        { en: "grip (v)", vi: "hấp dẫn", ipa: "/ɡrɪp/" },
        { en: "lifelike (adj)", vi: "sống động", ipa: "/ˈlaɪf.laɪk/" },
        { en: "alley (n)", vi: "sân chơi", ipa: "/ˈæl.i/" },
        { en: "license plate (n)", vi: "biển số xe", ipa: "/ˈlaɪ.səns ˌpleɪt/" },
        { en: "hybrid (n)", vi: "kết hợp", ipa: "/ˈhaɪ.brɪd/" },
        { en: "notepad (n)", vi: "sổ ghi chú", ipa: "/ˈnəʊt.pæd/" }
    ],
    health_g11: [
        { en: "germ (n)", vi: "vi trùng", ipa: "/dʒɜːm/" },
        { en: "herb (n)", vi: "thảo mộc", ipa: "/hɜːb/" },
        { en: "detox (n)", vi: "giải độc", ipa: "/ˈdiː.tɒks/" },
        { en: "stale (adj)", vi: "không còn tươi", ipa: "/steɪl/" },
        { en: "rotten (adj)", vi: "bị hỏng", ipa: "/ˈrɒt.ən/" },
        { en: "appetite (n)", vi: "thèm ăn", ipa: "/ˈæpɪtaɪt/" },
        { en: "vegan (n)", vi: "người ăn chay", ipa: "/ˈviː.ɡən/" },
        { en: "fussy (adj)", vi: "kén ăn", ipa: "/ˈfʌs.i/" },
        { en: "catering industry (np)", vi: "ngành công nghệ thực phẩm", ipa: "/ˈkeɪ.tər.ɪŋ ˈɪn.də.stri/" },
        { en: "weird (adj)", vi: "kì dị", ipa: "/wɪəd/" },
        { en: "prescription (n)", vi: "đơn thuốc", ipa: "/prɪˈskrɪp.ʃən/" },
        { en: "speculate (v)", vi: "suy đoán", ipa: "/ˈspekjuleɪt/" },
        { en: "dehydrated (adj)", vi: "mất nước", ipa: "/ˌdiː.haɪˈdreɪ.tɪd/" },
        { en: "mascot (n)", vi: "linh vật", ipa: "/ˈmæs.kɒt/" }
    ],
    globalWarming: [
        { en: "protest (n,v)", vi: "cuộc biểu tình", ipa: "/ˈprəʊtest/" },
        { en: "heatwave (n)", vi: "nắng nóng", ipa: "/ˈhiːtweɪv/" },
        { en: "carpool (n)", vi: "đi chung xe", ipa: "/ˈkɑːˌpuːl/" }
    ],
    heritage: [
        { en: "give voice to sth (idiom)", vi: "đưa ra tiếng nói", ipa: "" },
        { en: "crowdfunding (n)", vi: "huy động vốn từ cộng đồng", ipa: "/ˈkraʊd.fʌn.dɪŋ/" },
        { en: "terrace (n)", vi: "dãy nhà", ipa: "/ˈter.əs/" },
        { en: "acropolis (n)", vi: "đô thị", ipa: "/əˈkrɒp.ə.lɪs/" },
        { en: "authentic (adj)", vi: "đích thực", ipa: "/ɔːˈθentɪk/" },
        { en: "descend (v)", vi: "hậu duệ", ipa: "/dɪˈsend/" },
        { en: "go about (vp)", vi: "to begin to do something or deal with something", ipa: "/ɡəʊ əˈbaʊt/" }
    ],
    technology: [
        { en: "tech-savvy (adj)", vi: "có hiểu biết nhiều về công nghệ, nhất là máy tính", ipa: "/tek ˈsæv.i/" },
        { en: "geek (n)", vi: "người rất am hiểu về một lĩnh vực nào đó, đặc biệt là về công nghệ, máy tính", ipa: "/ɡiːk/" },
        { en: "hotspot (n)", vi: "điểm có thể kết nối mạng, điểm nóng (nơi có tình hình chiến sự bất ổn)", ipa: "/ˈhɒt.spɒt/" },
        { en: "console (v)", vi: "an ủi", ipa: "/kənˈsəʊl/" },
        { en: "obsessed (adj)", vi: "ám ảnh", ipa: "/əbˈsest/" },
        { en: "grasp (n)", vi: "sự nắm vững, hiểu biết về một chủ đề hay sự kiện khó", ipa: "/ɡrɑːsp/" },
        { en: "brainchild (n)", vi: "ý tưởng phát minh thuộc về trí tuệ, ý tưởng gốc", ipa: "/ˈbreɪn.tʃaɪld/" }
    ]
    ,
    // ===========================================
    // DỮ LIỆU SỐ ĐẾM (UNIT 20)
    // ===========================================
    // ===========================================
// DỮ LIỆU SỐ ĐẾM (UNIT 20)
// ===========================================
    numbers: [
        // 1-20
        { en: "one", vi: "1", ipa: "/wʌn/" },
        { en: "two", vi: "2", ipa: "/tuː/" },
        { en: "three", vi: "3", ipa: "/θriː/" },
        { en: "four", vi: "4", ipa: "/fɔː(r)/" },
        { en: "five", vi: "5", ipa: "/faɪv/" },
        { en: "six", vi: "6", ipa: "/sɪks/" },
        { en: "seven", vi: "7", ipa: "/ˈsɛvn/" },
        { en: "eight", vi: "8", ipa: "/eɪt/" },
        { en: "nine", vi: "9", ipa: "/naɪn/" },
        { en: "ten", vi: "10", ipa: "/tɛn/" },
        { en: "eleven", vi: "11", ipa: "/ɪˈlɛvn/" },
        { en: "twelve", vi: "12", ipa: "/twɛlv/" },
        { en: "thirteen", vi: "13", ipa: "/θɜːˈtiːn/" },
        { en: "fourteen", vi: "14", ipa: "/fɔːˈtiːn/" },
        { en: "fifteen", vi: "15", ipa: "/fɪfˈtiːn/" },
        { en: "sixteen", vi: "16", ipa: "/sɪksˈtiːn/" },
        { en: "seventeen", vi: "17", ipa: "/sɛvnˈtiːn/" },
        { en: "eighteen", vi: "18", ipa: "/eɪˈtiːn/" },
        { en: "nineteen", vi: "19", ipa: "/naɪnˈtiːn/" },
        { en: "twenty", vi: "20", ipa: "/ˈtwɛnti/" },
        // Hàng chục
        { en: "thirty", vi: "30", ipa: "/ˈθɜːti/" },
        { en: "forty", vi: "40", ipa: "/ˈfɔːti/" },
        { en: "fifty", vi: "50", ipa: "/ˈfɪfti/" },
        { en: "sixty", vi: "60", ipa: "/ˈsɪksti/" },
        { en: "seventy", vi: "70", ipa: "/ˈsɛvnti/" },
        { en: "eighty", vi: "80", ipa: "/ˈeɪti/" },
        { en: "ninety", vi: "90", ipa: "/ˈnaɪnti/" },
        // Hàng lớn
        { en: "one hundred", vi: "100", ipa: "/wʌn ˈhʌndrəd/" },
        { en: "one hundred and one", vi: "101", ipa: "/wʌn ˈhʌndrəd ənd wʌn/" },
        { en: "one thousand", vi: "1,000", ipa: "/wʌn ˈθaʊznd/" },
        { en: "ten thousand", vi: "10,000", ipa: "/tɛn ˈθaʊznd/" },
        { en: "one hundred thousand", vi: "100,000", ipa: "/wʌn ˈhʌndrəd ˈθaʊznd/" },
        { en: "one million", vi: "1,000,000", ipa: "/wʌn ˈmɪljən/" },
        { en: "one billion", vi: "1,000,000,000", ipa: "/wʌn ˈbɪljən/" }
    ]
};
// Biến toàn cục để giữ danh sách giọng đọc
let availableVoices = []; 

// ===========================================
// CUSTOM MODAL (HỘP THOẠI ĐẸP) (ĐÃ SỬA LỖI)
// ===========================================
class CustomModal {
    constructor() {
        this.overlay = document.getElementById('custom-modal-overlay');
        this.modalBox = document.getElementById('custom-modal-box');
        this.messageEl = document.getElementById('custom-modal-message');
        this.inputEl = document.getElementById('custom-modal-input');
        this.radiosEl = document.getElementById('custom-modal-radios'); // MỚI
        this.okBtn = document.getElementById('custom-modal-btn-ok');
        this.cancelBtn = document.getElementById('custom-modal-btn-cancel');
    }

    show(message, options = {}) {
        // CẬP NHẬT: Thêm radioOptions
        const { type = 'alert', defaultValue = '', radioOptions = [] } = options;
        
        this.messageEl.innerText = message;

        // CẬP NHẬT: Reset tất cả các thành phần
        this.inputEl.classList.add('hidden');
        this.radiosEl.classList.add('hidden');
        this.radiosEl.innerHTML = '';
        
        if (type === 'prompt') {
            this.inputEl.classList.remove('hidden');
            this.inputEl.value = defaultValue;
            this.cancelBtn.classList.remove('hidden');
        } else if (type === 'confirm') {
            this.cancelBtn.classList.remove('hidden');
        } else if (type === 'radio') { // MỚI: Xử lý loại radio
            radioOptions.forEach((opt, index) => {
                const checked = index === 0 ? 'checked' : ''; // Tự động chọn cái đầu tiên
                this.radiosEl.innerHTML += `
                    <span class="radio-option">
                        <input type="radio" id="modal-radio-${opt.value}" name="modal-radio" value="${opt.value}" ${checked}>
                        <label for="modal-radio-${opt.value}">${opt.text}</label>
                    </span>
                `;
            });
            this.radiosEl.classList.remove('hidden');
            this.cancelBtn.classList.remove('hidden');
        } else { // 'alert'
            this.cancelBtn.classList.add('hidden');
        }

        this.overlay.classList.remove('hidden');
        
        if (type === 'prompt') {
            this.inputEl.focus();
            this.inputEl.select();
        } else {
            this.okBtn.focus();
        }

        // Xử lý phím Enter / Escape
        const handleKeydown = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.okBtn.click();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                this.cancelBtn.click();
            }
        };
        document.addEventListener('keydown', handleKeydown);

        return new Promise((resolve) => {
            // Hàm dọn dẹp và giải quyết
            const complete = (value) => {
                document.removeEventListener('keydown', handleKeydown);
                this.hide();
                resolve(value);
            };

            this.okBtn.onclick = () => {
                if (type === 'prompt') {
                    complete(this.inputEl.value);
                } else if (type === 'radio') { // MỚI: Lấy giá trị radio
                    const checkedRadio = this.radiosEl.querySelector('input[name="modal-radio"]:checked');
                    complete(checkedRadio ? checkedRadio.value : null);
                } else {
                    complete(true); // 'confirm' or 'alert'
                }
            };

            this.cancelBtn.onclick = () => {
                if (type === 'prompt') {
                    complete(null);
                } else if (type === 'radio') { // MỚI
                    complete(null); // Hủy radio cũng trả về null
                } else {
                    complete(false); // 'confirm'
                }
            };

            this.overlay.onclick = (e) => {
                if (e.target === this.overlay) {
                    this.cancelBtn.click(); // Kích hoạt logic "Cancel"
                }
            };
        });
    }

    // Hàm hide() bây giờ CHỈ ẩn UI
    hide() {
        this.overlay.classList.add('hidden');
        // CẬP NHẬT: Ẩn cả radios
        this.radiosEl.classList.add('hidden');
        this.inputEl.classList.add('hidden');

        // Xóa các trình xử lý sự kiện để tránh gọi lại
        this.okBtn.onclick = null;
        this.cancelBtn.onclick = null;
        this.overlay.onclick = null;
    }

    // Các hàm tiện ích (không đổi)
    alert(message) {
        return this.show(message, { type: 'alert' });
    }
    confirm(message) {
        return this.show(message, { type: 'confirm' });
    }
    prompt(message, defaultValue = '') {
        return this.show(message, { type: 'prompt', defaultValue });
    }

    // MỚI: Hàm tiện ích cho radio
    radio(message, radioOptions) {
        return this.show(message, { type: 'radio', radioOptions });
    }
}
// Khởi tạo một đối tượng modal toàn cục
const MyModal = new CustomModal();
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// ===========================================
// === HÀM speakText ĐÃ SỬA LỖI ===
// ===========================================
function speakText(event, text) {
    event.stopPropagation();

    // === SỬA LỖI 2: Loại bỏ (v), (n), (adj), (n.phr), (phr.v), etc. ===
    // Regex này tìm và loại bỏ các thẻ ở cuối chuỗi
    const cleanText = text.replace(/\s*\(.*\)\s*$/, '').trim();
    // === KẾT THÚC SỬA LỖI 2 ===

    if ('speechSynthesis' in window) {
        // Sử dụng cleanText đã được làm sạch
        const utterance = new SpeechSynthesisUtterance(cleanText); 
        utterance.lang = 'en-US';

        // === LOGIC CHỌN GIỌNG ĐỌC MỚI ===
        const selectedVoiceURI = localStorage.getItem('selectedVoiceURI');

        // === SỬA LỖI 1: Đảm bảo danh sách giọng đọc được tải ===
        // `availableVoices` có thể rỗng khi tải trang lần đầu, đặc biệt trên di động.
        // Thử tải lại danh sách nếu nó rỗng.
        if (availableVoices.length === 0) {
            availableVoices = speechSynthesis.getVoices().filter(voice => voice.lang.startsWith('en-'));
        }
        // === KẾT THÚC SỬA LỖI 1 ===

        if (selectedVoiceURI && selectedVoiceURI !== 'auto') {
            // Tìm giọng đọc đã lưu trong danh sách (bây giờ đã cập nhật hơn)
            const selectedVoice = availableVoices.find(voice => voice.voiceURI === selectedVoiceURI);
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
        }
        // Nếu là 'auto' hoặc không tìm thấy, trình duyệt sẽ tự chọn giọng mặc định
        // === KẾT THÚC LOGIC MỚI ===

        window.speechSynthesis.speak(utterance);
    } else {
        MyModal.alert('Trình duyệt không hỗ trợ API phát âm.');
    }
}

function translateText(event, text) {
    event.stopPropagation();
    const encodedText = encodeURIComponent(text);
    const url = `https://translate.google.com/?sl=auto&tl=vi&text=${encodedText}&op=translate`;
    const features = `width=600,height=700,left=${(screen.width-600)/2},top=${(screen.height-700)/2},resizable=yes,scrollbars=yes`;
    window.open(url, 'googleTranslatePopup', features);
}

// ===========================================
// === HÀM populateVoiceList ĐÃ SỬA LỖI ===
// ===========================================
/**
 * Tải và hiển thị danh sách giọng đọc tiếng Anh
 * vào menu thả xuống.
 * PHIÊN BẢN NÂNG CẤP: An toàn khi gọi nhiều lần.
 */
function populateVoiceList() {
    // 1. Luôn lấy danh sách giọng đọc MỚI NHẤT từ trình duyệt
    const currentVoices = speechSynthesis.getVoices().filter(voice => voice.lang.startsWith('en-'));
    
    // 2. Nếu trình duyệt vẫn chưa có giọng đọc, và
    //    biến toàn cục 'availableVoices' cũng rỗng -> thì thoát, không làm gì cả.
    if (currentVoices.length === 0 && availableVoices.length === 0) {
        // console.log("Vẫn đang chờ giọng đọc...");
        return; 
    }
    
    // 3. Nếu danh sách MỚI có số lượng y hệt danh sách CŨ (đã lưu trong biến toàn cục)
    //    -> nghĩa là danh sách đã được tải và không có gì thay đổi -> thoát.
    //    Đây là cách ngăn hàm xây dựng lại menu một cách không cần thiết.
    if (currentVoices.length === availableVoices.length) {
        // console.log("Giọng đọc đã được tải, không cần cập nhật.");
        return;
    }

    // 4. CHỈ KHI ĐẾN ĐÂY:
    //    Chúng ta mới phát hiện ra một danh sách giọng đọc mới (ví dụ: từ 0 -> 20)
    //    Tiến hành cập nhật biến toàn cục VÀ xây dựng lại menu
    
    // console.log("Phát hiện danh sách giọng đọc mới! Đang cập nhật menu...");
    availableVoices = currentVoices; // Cập nhật biến toàn cục
    
    const voiceSelectMenu = document.getElementById('voiceSelectMenu');
    if (!voiceSelectMenu) return; // Thoát nếu không tìm thấy menu

    const savedVoiceURI = localStorage.getItem('selectedVoiceURI') || 'auto';
    voiceSelectMenu.innerHTML = ''; // Xóa các tùy chọn cũ (như "Đang tải...")

    // 5. Thêm tùy chọn "Tự động" (Mặc định)
    const defaultOption = document.createElement('option');
    defaultOption.value = 'auto';
    defaultOption.textContent = 'Tự động (Default)';
    voiceSelectMenu.appendChild(defaultOption);

    // 6. Thêm các giọng đọc tiếng Anh tìm thấy
    availableVoices.forEach(voice => {
        const option = document.createElement('option');
        option.value = voice.voiceURI;
        // Hiển thị tên giọng đọc, ví dụ: "Google US English (en-US)"
        option.textContent = `${voice.name} (${voice.lang})`;
        
        // Nếu giọng này là giọng đã lưu, chọn nó
        if (voice.voiceURI === savedVoiceURI) {
            option.selected = true;
        }
        voiceSelectMenu.appendChild(option);
    });
}

// ===========================================
// QUIZ CLASS
// ===========================================
class QuizManager {
    constructor(containerId, data, type = 'word') {
        this.containerId = containerId; // e.g., "master-quiz-container" or "lib-My-List-1"
        this.data = data;
        this.type = type; // 'word', 'number', or 'custom'
        this.currentIndex = 0;
        this.correctCount = 0;
        this.incorrectCount = 0;
        this.mistakePile = [];
        this.newCorrectCounter = 0;
        this.shuffledDeck = [];
        this.originalLength = 0;
        //this.allOptions = []; // Sẽ được thay thế bằng 2 pool dưới
        this.vocabOptionPool = [];
        this.numberOptionPool = [];
        this.storageKey = `quizState_${this.containerId}`;
        this.timeoutId = null;
    }

    initialize() {
        this.currentIndex = 0;
        this.correctCount = 0;
        this.incorrectCount = 0;
        this.mistakePile = [];
        this.newCorrectCounter = 0;

        // === CẬP NHẬT: TẠO KHO TÙY CHỌN RIÊNG BIỆT ===
        // Tạo kho từ vựng
        const vocabPool = [];
        for (const key in vocabularyData) {
            if (key !== 'numbers' && Array.isArray(vocabularyData[key])) {
                vocabPool.push(...vocabularyData[key]);
            }
        }
        this.vocabOptionPool = [...new Set(vocabPool.map(item => item.vi).filter(Boolean))];

        // Tạo kho số
        const numberPool = vocabularyData.numbers || [];
        this.numberOptionPool = [...new Set(numberPool.map(item => item.vi).filter(Boolean))];
        // === KẾT THÚC CẬP NHẬT ===

        if (!this.loadState()) {
            if (this.type === 'word') {
                this.shuffledDeck = shuffleArray(Object.values(this.data).filter(Array.isArray).flat());
            } else { 
                this.shuffledDeck = shuffleArray(this.data);
            }
            this.originalLength = this.shuffledDeck.length;
            
            this.render();
        }
    }

    saveState() {
        const state = {
            currentIndex: this.currentIndex,
            correctCount: this.correctCount,
            incorrectCount: this.incorrectCount,
            mistakePile: this.mistakePile,
            newCorrectCounter: this.newCorrectCounter,
            shuffledDeck: this.shuffledDeck,
            originalLength: this.originalLength,
        };
        localStorage.setItem(this.storageKey, JSON.stringify(state));
    }

    loadState() {
        const savedState = localStorage.getItem(this.storageKey);

        // === CẬP NHẬT: TẠO KHO TÙY CHỌN RIÊNG BIỆT (PHẢI CÓ TRONG CẢ LOADSTATE) ===
        // Tạo kho từ vựng
        const vocabPool = [];
        for (const key in vocabularyData) {
            if (key !== 'numbers' && Array.isArray(vocabularyData[key])) {
                vocabPool.push(...vocabularyData[key]);
            }
        }
        this.vocabOptionPool = [...new Set(vocabPool.map(item => item.vi).filter(Boolean))];

        // Tạo kho số
        const numberPool = vocabularyData.numbers || [];
        this.numberOptionPool = [...new Set(numberPool.map(item => item.vi).filter(Boolean))];
        // === KẾT THÚC CẬP NHẬT ===

        if (savedState) {
            const state = JSON.parse(savedState);
            this.currentIndex = state.currentIndex;
            this.correctCount = state.correctCount;
            this.incorrectCount = state.incorrectCount;
            this.mistakePile = state.mistakePile;
            this.newCorrectCounter = state.newCorrectCounter;
            this.shuffledDeck = state.shuffledDeck;
            this.originalLength = state.originalLength;
            
            this.render();
            return true;
        }
        return false;
    }

    render() {
        const container = document.getElementById(this.containerId);
        if (!container) return;

        if (this.currentIndex >= this.shuffledDeck.length) {
            this.renderComplete(container);
            return;
        }

        const current = this.shuffledDeck[this.currentIndex];
        const correctAnswer = current.vi; // e.g., "thừa kế"
        
        // === SỬA LỖI LOGIC TẠI ĐÂY (NÂNG CẤP) ===

        let incorrectOptionPool;

        // 1. Kiểm tra xem câu hỏi này là SỐ hay TỪ VỰNG
        // Bằng cách xem đáp án đúng của nó có nằm trong kho số không
        const isNumber = this.numberOptionPool.includes(correctAnswer);

        if (isNumber) {
            // Nếu là SỐ, kho đáp án sai PHẢI là kho SỐ
            incorrectOptionPool = this.numberOptionPool;
        } else {
            // Nếu là TỪ VỰNG, kho đáp án sai PHẢI là kho TỪ VỰNG
            incorrectOptionPool = this.vocabOptionPool;
        }

        // 2. Lọc ra TẤT CẢ các đáp án sai (loại bỏ đáp án đúng) từ kho ĐÃ CHỌN
        const allIncorrectOptions = incorrectOptionPool.filter(opt => opt !== correctAnswer);
        
        // 3. XÁO TRỘN danh sách các đáp án sai đó
        const shuffledIncorrectPool = shuffleArray(allIncorrectOptions);
        
        // 4. Lấy 3 đáp án sai ngẫu nhiên từ danh sách đã xáo trộn
        const incorrectOptions = shuffledIncorrectPool.slice(0, 3);
        
        // === KẾT THÚC SỬA LỖI ===
        
        // 5. Gộp đáp án đúng và 3 đáp án sai, sau đó xáo trộn lần cuối để ra A,B,C,D
        const options = shuffleArray([correctAnswer, ...incorrectOptions]);
        const prefixes = ['A', 'B', 'C', 'D'];

        container.innerHTML = `
            <div class="quiz-question">
                <span>${current.en}</span>
                <button class="btn-audio" title="Phát âm" onclick="speakText(event, '${current.en}')">🔊</button>
                <button class="btn-translate" title="Dịch" onclick="translateText(event, '${current.en}')">Dịch</button>
            </div>
            <div class="quiz-ipa">${current.ipa || '&nbsp;'}</div>
            <div class="quiz-options">
                ${options.map((opt, i) => `
                    <button data-correct="${opt === correctAnswer}" onclick="quizManagers['${this.containerId}'].checkAnswer(this)">
                        <b>${prefixes[i]}.</b> ${opt}
                    </button>
                `).join('')}
            </div>
            <div class="quiz-feedback"></div>
            <div class="quiz-controls">
                <span class="quiz-status">Câu ${this.currentIndex + 1} / ${this.originalLength} | Cần ôn: ${this.mistakePile.length}</span>
                <div>
                    <button class="btn-reset" onclick="quizManagers['${this.containerId}'].reset()">Làm lại</button>
                    <button class="btn-5050" onclick="quizManagers['${this.containerId}'].useFiftyFifty()">50/50</button>
                    <button class="btn-next hidden" onclick="quizManagers['${this.containerId}'].next()">Câu tiếp</button>
                </div>
            </div>
        `;
    }

    checkAnswer(btn) {
        const container = document.getElementById(this.containerId);
        const isCorrect = btn.dataset.correct === 'true';
        const feedback = container.querySelector('.quiz-feedback');
        const buttons = container.querySelectorAll('.quiz-options button');
        const current = this.shuffledDeck[this.currentIndex];

        buttons.forEach(b => {
            b.disabled = true;
            if (b.dataset.correct === 'true') b.classList.add('correct');
        });

        const btn5050 = container.querySelector('.btn-5050');
        if (btn5050) btn5050.disabled = true;

        if (isCorrect) {
            this.correctCount++;
            const mistakeIndex = this.mistakePile.indexOf(current);
            
            if (mistakeIndex > -1) {
                this.mistakePile.splice(mistakeIndex, 1);
            } else {
                this.newCorrectCounter++;
            }

            btn.classList.add('correct');
            feedback.textContent = 'Chính xác!';
            feedback.className = 'quiz-feedback correct';
            
            if (this.timeoutId) clearTimeout(this.timeoutId);
            this.timeoutId = setTimeout(() => this.next(), 1000);
        } else {
            this.incorrectCount++;
            if (!this.mistakePile.includes(current)) {
                this.mistakePile.push(current);
            }

            btn.classList.add('incorrect');
            feedback.textContent = 'Chưa đúng!';
            feedback.className = 'quiz-feedback incorrect';
            container.querySelector('.btn-next').classList.remove('hidden');
        }
    }

    next() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }

        this.currentIndex++;

        if (this.newCorrectCounter >= REVIEW_INTERVAL && this.mistakePile.length > 0) {
            const review = this.mistakePile.shift();
            this.shuffledDeck.splice(this.currentIndex, 0, review);
            this.newCorrectCounter = 0;
        }

        this.render();
        this.saveState();
    }

    useFiftyFifty() {
        const container = document.getElementById(this.containerId);
        const buttons = [...container.querySelectorAll('.quiz-options button')];
        const incorrectBtns = buttons.filter(b => b.dataset.correct === 'false');
        
        shuffleArray(incorrectBtns).slice(0, 2).forEach(b => b.classList.add('hidden'));
        container.querySelector('.btn-5050').disabled = true;
    }

    async reset() {
        const confirmed = await MyModal.confirm("Bạn có chắc chắn muốn làm lại từ đầu không? Toàn bộ tiến trình đã lưu sẽ bị xoá.");
        if (confirmed) {
            localStorage.removeItem(this.storageKey);
            this.initialize();
        }
    }

    renderComplete(container) {
        localStorage.removeItem(this.storageKey); 
        
        let buttons = `<button class="btn-next" onclick="quizManagers['${this.containerId}'].initialize()">Làm lại</button>`;
        
        if (this.type === 'custom') {
            buttons += `<button class="btn-next" onclick="quizManagers['${this.containerId}'].extendLibrary()">Thêm từ mới</button>`;
            buttons += `<button class="btn-reset" onclick="quizManagers['${this.containerId}'].deleteLibrary()">Xoá thư viện</button>`;
        }

        container.innerHTML = `
            <h3>🎉 Chúc mừng!</h3>
            <p>Bạn đã hoàn thành ${this.originalLength} câu hỏi gốc.</p>
            <p class="quiz-score">
                Kết quả: 
                <span class="correct-score">${this.correctCount} Lượt Đúng</span> / 
                <span class="incorrect-score">${this.incorrectCount} Lượt Sai</span>
            </p>
            ${buttons}
        `;
    }

    async extendLibrary() {
        if (this.type !== 'custom') return;

        const libName = document.getElementById(`${this.containerId}-title`).textContent;
        const libraries = JSON.parse(localStorage.getItem('myLibraries'));
        let currentLibrary = libraries[libName] || [];
        
        const numStr = await MyModal.prompt(`Thư viện "${libName}" hiện có ${currentLibrary.length} từ.\nBạn muốn thêm bao nhiêu từ mới?`, "10");
        if (numStr === null || isNaN(numStr) || parseInt(numStr) <= 0) return;
        
        const numToAdd = parseInt(numStr);
        
        let fullPool = [];
        for (const key in vocabularyData) {
            if (key !== 'numbers' && Array.isArray(vocabularyData[key])) {
                fullPool = fullPool.concat(vocabularyData[key]);
            }
        }
        const uniquePool = [...new Map(fullPool.map(item => [item['en'], item])).values()];
        
        const currentWordsSet = new Set(currentLibrary.map(item => item.en));
        const availablePool = uniquePool.filter(item => !currentWordsSet.has(item.en));
        
        if (availablePool.length === 0) {
            MyModal.alert("Bạn đã học hết tất cả từ vựng trong kho!");
            return;
        }
        
        const wordsToGet = Math.min(numToAdd, availablePool.length);
        const newWords = shuffleArray(availablePool).slice(0, wordsToGet);
        
        const updatedLibrary = currentLibrary.concat(newWords);
        libraries[libName] = updatedLibrary;
        localStorage.setItem('myLibraries', JSON.stringify(libraries));
        
        MyModal.alert(`Đã thêm ${wordsToGet} từ mới vào "${libName}".\nTổng số: ${updatedLibrary.length} từ.`);
        
        this.data = updatedLibrary;
        this.initialize();
    }

    async deleteLibrary() {
        if (this.type !== 'custom') return;
        
        const libName = document.getElementById(`${this.containerId}-title`).textContent;
        const success = await deleteLibrary(libName);
        
        if (success) {
            document.getElementById('main-menu').classList.remove('hidden');
            document.getElementById('quiz-area').classList.add('hidden');
        }
    }
}

// ===========================================
// GLOBAL QUIZ MANAGERS
// ===========================================
const quizManagers = {};

// ===========================================
// HÀM QUẢN LÝ THƯ VIỆN (TÁI CẤU TRÚC)
// ===========================================

async function deleteLibrary(libName) {
    const confirmed = await MyModal.confirm(`Bạn có chắc chắn muốn XOÁ vĩnh viễn thư viện "${libName}" không?`);
        
    if (!confirmed) {
        return false; 
    }
    
    const libraries = JSON.parse(localStorage.getItem('myLibraries') || '{}');
    delete libraries[libName];
    localStorage.setItem('myLibraries', JSON.stringify(libraries));
    
    const quizId = 'lib-' + libName.replace(/\s+/g, '-');

    // === DÒNG SỬA LỖI MỚI (THÊM VÀO ĐÂY) ===
    // Xóa file lưu tiến trình của quiz cũ
    localStorage.removeItem(`quizState_${quizId}`);
    // ========================================
    
    delete quizManagers[quizId];
    
    document.getElementById(quizId + '-section')?.remove();
    document.querySelector(`[data-lib-name="${libName}"]`)?.remove();
    
    return true; 
}


function loadMyLibraries() {
    const libraries = JSON.parse(localStorage.getItem('myLibraries') || '{}');
    const grid = document.getElementById('custom-library-grid');
    grid.innerHTML = ''; 
    
    for (const libName in libraries) {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.textContent = libName;
        const quizId = 'lib-' + libName.replace(/\s+/g, '-'); 
        btn.setAttribute('data-quiz', quizId);
        btn.setAttribute('data-lib-name', libName); 
        
        btn.addEventListener('click', () => {
            showQuiz(quizId);
        });

        grid.appendChild(btn);
        
        createQuizSection(quizId, libName);
    }
}

function createQuizSection(quizId, libName) {
    const quizArea = document.getElementById('quiz-area');
    if (document.getElementById(quizId + '-section')) return;
    
    const section = document.createElement('section');
    section.id = quizId + '-section';
    section.className = 'unit-section hidden';
    
    section.innerHTML = `
        <h2 id="${quizId}-title">${libName}</h2>
        <div id="${quizId}" class="quiz-container"></div>
    `;
    quizArea.appendChild(section);
}


async function createNewLibrary() {
    const libName = await MyModal.prompt("Nhập tên thư viện của bạn:", "Bài học 1");
    if (libName === null || libName.trim() === '') return; 

    const libraries = JSON.parse(localStorage.getItem('myLibraries') || '{}');
    if (libraries[libName]) {
        MyModal.alert("Tên thư viện này đã tồn tại!");
        return;
    }
    
    // === PHẦN SỬA ĐỔI: SỬ DỤNG RADIO THAY VÌ CONFIRM ===
    
    // 1. Định nghĩa các lựa chọn radio
    const radioOptions = [
        { value: 'vocab', text: 'Chỉ \'Ôn tập từ vựng\' (Tất cả bài học)' },
        { value: 'numbers', text: 'Chỉ \'Ôn tập số\'' },
        { value: 'both', text: 'Bao gồm cả hai nguồn trên' }
    ];

    // 2. Hiển thị modal radio
    const selection = await MyModal.radio("Chọn nguồn từ vựng để tạo thư viện:", radioOptions);

    // 3. Xử lý nếu người dùng bấm "Cancel"
    if (selection === null) {
        MyModal.alert("Đã hủy tạo thư viện.");
        return;
    }

    // 4. Xây dựng nguồn từ vựng (fullPool) dựa trên lựa chọn
    let fullPool = [];
    switch (selection) {
        case 'vocab':
            for (const key in vocabularyData) {
                if (key !== 'numbers' && Array.isArray(vocabularyData[key])) {
                    fullPool = fullPool.concat(vocabularyData[key]);
                }
            }
            break;
        case 'numbers':
            if (vocabularyData.numbers && Array.isArray(vocabularyData[numbers])) { // Sửa lỗi nhỏ: vocabularyData[key] -> vocabularyData.numbers
                fullPool = fullPool.concat(vocabularyData.numbers);
            }
            break;
        case 'both':
            for (const key in vocabularyData) {
                if (Array.isArray(vocabularyData[key])) { // Lấy tất cả, kể cả 'numbers'
                    fullPool = fullPool.concat(vocabularyData[key]);
                }
            }
            break;
    }

    if (fullPool.length === 0) {
        // Trường hợp này gần như không xảy ra nếu data có sẵn, nhưng để an toàn
        MyModal.alert("Nguồn dữ liệu bạn chọn không có từ vựng. Thư viện chưa được tạo.");
        return;
    }
    // === KẾT THÚC SỬA ĐỔI ===
    
    const numStr = await MyModal.prompt("Bạn muốn học bao nhiêu từ?", "20");
    if (numStr === null || isNaN(numStr) || parseInt(numStr) <= 0) return;
    let numWords = parseInt(numStr);

    
    const uniquePool = [...new Map(fullPool.map(item => [item['en'], item])).values()];
    let shuffledPool = shuffleArray(uniquePool);
    
    if (numWords > shuffledPool.length) {
        // Sửa lại câu thông báo cho rõ ràng
        MyModal.alert(`Chỉ có ${shuffledPool.length} từ trong kho (từ các nguồn bạn đã chọn).\nĐã tạo thư viện với ${shuffledPool.length} từ.`);
        numWords = shuffledPool.length;
    }
    
    const newLibraryWords = shuffledPool.slice(0, numWords);
    
    libraries[libName] = newLibraryWords;
    localStorage.setItem('myLibraries', JSON.stringify(libraries));
    
    loadMyLibraries();
    MyModal.alert(`Đã tạo thư viện "${libName}" với ${numWords} từ.`);
}

// ===========================================
// LOGIC BẢNG QUẢN LÝ (MỚI)
// ===========================================
function openLibraryManager() {
    const listContainer = document.getElementById('manager-panel-list');
    const panel = document.getElementById('manager-panel-overlay');
    listContainer.innerHTML = ''; 
    
    const libraries = JSON.parse(localStorage.getItem('myLibraries') || '{}');
    const libNames = Object.keys(libraries);
    
    if (libNames.length === 0) {
        listContainer.innerHTML = '<p style="text-align: center;">Bạn chưa có thư viện nào.</p>';
    } else {
        libNames.forEach(libName => {
            const words = libraries[libName];
            const wordCount = words.length;

            const item = document.createElement('div');
            item.className = 'manager-panel-item';
            
            item.innerHTML = `
                <span class="manager-panel-item-name">${libName} (${wordCount} từ)</span>
                <div class="manager-panel-item-actions">
                    <button class="btn-view-lib">Xem</button>
                    <button class="btn-delete-lib">Xóa</button>
                </div>
            `;
            
            item.querySelector('.btn-view-lib').addEventListener('click', () => {
                viewLibraryWords(libName, words);
            });
            
            item.querySelector('.btn-delete-lib').addEventListener('click', async () => {
                const success = await deleteLibrary(libName);
                if (success) {
                    openLibraryManager();
                }
            });
            
            listContainer.appendChild(item);
        });
    }
    
    panel.classList.remove('hidden');
}

function viewLibraryWords(libName, wordsArray) {
    if (!wordsArray) { 
        const libraries = JSON.parse(localStorage.getItem('myLibraries') || '{}');
        wordsArray = libraries[libName] || [];
    }
    
    const formattedString = wordsArray
        .map((word, i) => `${i + 1}. ${word.en}: ${word.vi}`)
        .join('\n');
        
    const message = `Danh sách từ trong "${libName}":\n\n${formattedString}`;
    
    MyModal.alert(message);
}


// ===========================================
// KHỞI ĐỘNG
// ===========================================
document.addEventListener('DOMContentLoaded', () => {
    const mainMenu = document.getElementById('main-menu');
    const quizArea = document.getElementById('quiz-area');
    const categoryButtons = document.querySelectorAll('.category-btn[data-quiz]');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // === BIẾN MỚI CHO MENU GIỌNG ĐỌC ===
    const voiceSelectMenu = document.getElementById('voiceSelectMenu');
    // =================================

    window.showQuiz = function(quizId) {
        mainMenu.classList.add('hidden');
        quizArea.classList.remove('hidden');

        document.querySelectorAll('.unit-section').forEach(section => {
            section.classList.add('hidden');
        });

        const quizSectionId = quizId + '-section';
        document.getElementById(quizSectionId)?.classList.remove('hidden');

        if (!quizManagers[quizId]) {
            let data, type;
            if (quizId.startsWith('lib-')) {
                const libName = document.querySelector(`[data-quiz="${quizId}"]`).dataset.libName;
                const libraries = JSON.parse(localStorage.getItem('myLibraries'));
                data = libraries[libName];
                type = 'custom';
            } else if (quizId === 'number-quiz-container') {
                data = vocabularyData.numbers;
                type = 'number';
            } else { // master-quiz-container
                data = vocabularyData;
                type = 'word';
            }
            
            if (data) { 
                quizManagers[quizId] = new QuizManager(quizId, data, type);
                quizManagers[quizId].initialize();
            } else {
                MyModal.alert("Lỗi: Không tìm thấy dữ liệu cho thư viện này. (Có thể đã bị xóa)");
                showMainMenu(); 
            }
        } else {
             quizManagers[quizId].initialize();
        }
    }
    
    function showMainMenu() {
        mainMenu.classList.remove('hidden');
        quizArea.classList.add('hidden');
    }

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const quizId = button.getAttribute('data-quiz');
            showQuiz(quizId);
        });
    });

    loadMyLibraries();

    document.getElementById('create-library-btn').addEventListener('click', createNewLibrary);

    backToMenuBtn?.addEventListener('click', showMainMenu);

    // --- Logic Menu (Dark Mode) ---
    const body = document.body;
    const menuBtn = document.getElementById('menuBtn');
    const menuPanel = document.getElementById('menuPanel');
    const toggleBtn = document.getElementById('toggleBtn');

    menuBtn?.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        menuPanel.classList.toggle('show');
    });
    
    document.addEventListener('click', (e) => {
        if (menuBtn && menuPanel && !menuBtn.contains(e.target) && !menuPanel.contains(e.target)) {
            menuBtn.classList.remove('active');
            menuPanel.classList.remove('show');
        }
    });
    
    toggleBtn?.addEventListener('click', () => {
        const isDark = body.classList.contains('dark-mode');
        body.classList.toggle('light-mode', isDark);
        body.classList.toggle('dark-mode', !isDark);
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    });
    
    // === LOGIC MỚI CHO VIỆC TẢI GIỌNG ĐỌC ===
    // Danh sách giọng đọc cần thời gian để tải,
    // chúng ta phải lắng nghe sự kiện 'voiceschanged'
    populateVoiceList(); // Chạy lần đầu (có thể danh sách rỗng)
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = populateVoiceList; // Chạy lại khi danh sách đã sẵn sàng
    }

    // Lắng nghe khi người dùng đổi giọng đọc và lưu lại
    voiceSelectMenu?.addEventListener('change', () => {
        localStorage.setItem('selectedVoiceURI', voiceSelectMenu.value);
    });
    // === KẾT THÚC LOGIC MỚI ===

    // ==================================================
    // === SỬA LỖI TẢI GIỌNG ĐỌC TRÊN DI ĐỘNG (THÊM MỚI) ===
    // ==================================================
    // Một số trình duyệt di động chỉ tải API giọng đọc sau khi
    // người dùng tương tác. Chúng ta sẽ "kích hoạt" nó
    // khi người dùng nhấp vào nút menu ☰.
    menuBtn?.addEventListener('click', () => {
        // Gọi hàm populateVoiceList "thông minh"
        // Nó sẽ chỉ chạy nếu danh sách giọng đọc thực sự đã được tải
        populateVoiceList();
    });
    // === KẾT THÚC SỬA LỖI DI ĐỘNG ===


    // --- SỰ KIỆN CHO BẢNG QUẢN LÝ (MỚI) ---
    const managerPanel = document.getElementById('manager-panel-overlay');
    const manageBtn = document.getElementById('manage-library-btn');
    const closeManageBtn = document.getElementById('manager-panel-close-btn');
    
    manageBtn.addEventListener('click', openLibraryManager);
    
    closeManageBtn.addEventListener('click', () => {
        managerPanel.classList.add('hidden');
    });
    
    managerPanel.addEventListener('click', (e) => {
        if (e.target === managerPanel) {
            managerPanel.classList.add('hidden');
        }
    });
});