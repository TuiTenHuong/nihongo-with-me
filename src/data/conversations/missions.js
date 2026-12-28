// 3 concrete communication missions ("Nhiệm vụ giao tiếp") tailored for each of the 18 roleplay scenarios.
// Each mission maps cleanly to a user turn index inside that conversation's `lines` array.

export const CONVERSATION_MISSIONS = {
  'conv-1': [
    { id: 'm1', label: 'Chào hỏi & giới thiệu quê quán', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đáp lời khen & hỏi sở thích', targetTurnIndex: 1 },
    { id: 'm3', label: 'Đồng ý hẹn & xin giữ liên lạc', targetTurnIndex: 2 }
  ],
  'conv-2': [
    { id: 'm1', label: 'Báo số người & hỏi món ngon', targetTurnIndex: 0 },
    { id: 'm2', label: 'Gọi món & nêu yêu cầu riêng', targetTurnIndex: 1 },
    { id: 'm3', label: 'Tính tiền & cảm ơn bữa ăn', targetTurnIndex: 2 }
  ],
  'conv-3': [
    { id: 'm1', label: 'Báo nhận phòng đã đặt trước', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đưa hộ chiếu & hỏi Wi-Fi/ăn sáng', targetTurnIndex: 1 },
    { id: 'm3', label: 'Nhận thẻ phòng & cảm ơn lễ tân', targetTurnIndex: 2 }
  ],
  'conv-4': [
    { id: 'm1', label: 'Nhờ hâm nóng cơm & xin đũa', targetTurnIndex: 0 },
    { id: 'm2', label: 'Trả lời túi nilon & cách trả tiền', targetTurnIndex: 1 },
    { id: 'm3', label: 'Xác nhận hóa đơn & cảm ơn', targetTurnIndex: 2 }
  ],
  'conv-5': [
    { id: 'm1', label: 'Gọi chủ tiệm & hỏi giá bánh', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đặt 2 hộp & hỏi túi/thẻ', targetTurnIndex: 1 },
    { id: 'm3', label: 'Thanh toán & cảm ơn thân thiện', targetTurnIndex: 2 }
  ],
  'conv-6': [
    { id: 'm1', label: 'Chào hàng xóm mới chuyển đến', targetTurnIndex: 0 },
    { id: 'm2', label: 'Tặng quà nhỏ từ Việt Nam', targetTurnIndex: 1 },
    { id: 'm3', label: 'Cảm ơn & nhờ giúp đỡ về sau', targetTurnIndex: 2 }
  ],
  'conv-7': [
    { id: 'm1', label: 'Hỏi cách chuyển tuyến Yamanote', targetTurnIndex: 0 },
    { id: 'm2', label: 'Nhờ nhân viên nói chậm/nhắc lại', targetTurnIndex: 1 },
    { id: 'm3', label: 'Xác nhận sân ga & cảm ơn', targetTurnIndex: 2 }
  ],
  'conv-8': [
    { id: 'm1', label: 'Mô tả triệu chứng cảm sốt', targetTurnIndex: 0 },
    { id: 'm2', label: 'Báo dị ứng & chọn thuốc không buồn ngủ', targetTurnIndex: 1 },
    { id: 'm3', label: 'Xác nhận liều uống & cảm ơn', targetTurnIndex: 2 }
  ],
  'conv-9': [
    { id: 'm1', label: 'Xin lỗi đến muộn & nêu lý do', targetTurnIndex: 0 },
    { id: 'm2', label: 'Cảm ơn & mời cà phê chuộc lỗi', targetTurnIndex: 1 },
    { id: 'm3', label: 'Hưởng ứng quán & rủ đi ngay', targetTurnIndex: 2 }
  ],
  'conv-10': [
    { id: 'm1', label: 'Hỏi lịch rảnh & rủ xem pháo hoa', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đề xuất giờ & điểm hẹn trước ga', targetTurnIndex: 1 },
    { id: 'm3', label: 'Chốt mua đồ ăn & hẹn gặp', targetTurnIndex: 2 }
  ],
  'conv-11': [
    { id: 'm1', label: 'Trình báo bị mất ví ở Koban', targetTurnIndex: 0 },
    { id: 'm2', label: 'Mô tả màu ví & giấy tờ bên trong', targetTurnIndex: 2 },
    { id: 'm3', label: 'Điền liên lạc & cảm ơn cảnh sát', targetTurnIndex: 3 }
  ],
  'conv-12': [
    { id: 'm1', label: 'Lịch sự báo món bị mang nhầm', targetTurnIndex: 0 },
    { id: 'm2', label: 'Nêu rõ món đã gọi ban đầu', targetTurnIndex: 1 },
    { id: 'm3', label: 'Đáp nhã nhặn & nhờ đổi món', targetTurnIndex: 2 }
  ],
  'conv-13': [
    { id: 'm1', label: 'Chào cả nhóm & nêu mục tiêu', targetTurnIndex: 0 },
    { id: 'm2', label: 'Chia sẻ kinh nghiệm & tinh thần học hỏi', targetTurnIndex: 1 },
    { id: 'm3', label: 'Xác nhận văn hóa nhóm lịch sự', targetTurnIndex: 2 }
  ],
  'conv-14': [
    { id: 'm1', label: 'Mở lời lịch sự xin gặp sếp', targetTurnIndex: 0 },
    { id: 'm2', label: 'Báo rõ việc bàn giao tài liệu', targetTurnIndex: 2 },
    { id: 'm3', label: 'Cảm ơn sếp thông cảm & hỗ trợ', targetTurnIndex: 3 }
  ],
  'conv-15': [
    { id: 'm1', label: 'Nêu quan điểm & so sánh khéo', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đề xuất quán gần ga hợp ngân sách', targetTurnIndex: 1 },
    { id: 'm3', label: 'Xung phong đặt bàn & báo nhóm', targetTurnIndex: 2 }
  ],
  'conv-16': [
    { id: 'm1', label: 'Giới thiệu tự tin & động lực', targetTurnIndex: 0 },
    { id: 'm2', label: 'Nêu điểm mạnh làm việc nhóm', targetTurnIndex: 1 },
    { id: 'm3', label: 'Đặt câu hỏi thông minh cuối buổi', targetTurnIndex: 2 }
  ],
  'conv-17': [
    { id: 'm1', label: 'Xin phép đề xuất mẫu mới', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đồng thuận khéo & thử nghiệm 1 tuần', targetTurnIndex: 1 },
    { id: 'm3', label: 'Nhận việc chuẩn bị & cảm ơn', targetTurnIndex: 2 }
  ],
  'conv-18': [
    { id: 'm1', label: 'Xin lỗi ngay & kiểm tra đơn hàng', targetTurnIndex: 0 },
    { id: 'm2', label: 'Đưa phương án giao hỏa tốc kịp giờ', targetTurnIndex: 1 },
    { id: 'm3', label: 'Cam kết khắc phục & cảm ơn khách', targetTurnIndex: 2 }
  ]
};

export function getConversationMissions(conv) {
  if (!conv) return [];
  if (CONVERSATION_MISSIONS[conv.id]) {
    return CONVERSATION_MISSIONS[conv.id];
  }
  const userLines = (conv.lines || []).filter((l) => l.speaker === 'user');
  return userLines.slice(0, 3).map((line, i) => ({
    id: `m${i + 1}`,
    label: (line.promptVi || `Hoàn thành lượt ${i + 1}`).replace(/:$/, ''),
    targetTurnIndex: i
  }));
}
