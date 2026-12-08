import { Col, Collapse, Progress, Row, Space } from 'antd';
import {
  HeartOutlined,
  QuestionCircleOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { BRAND_PROFILE, FAQ_ITEMS, SUPPORT_IMPACTS } from '../config/ecosystem';

export function ImpactAndFaqSection() {
  return (
    <section id="impact" className="section-block">
      <div className="page-container">
        <Row gutter={[24, 24]} align="stretch">
          {/* Transparency & Creator Note */}
          <Col xs={24} lg={11}>
            <div
              className="surface-card"
              style={{
                padding: '26px 24px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <div className="section-eyebrow">
                  <SafetyCertificateOutlined /> Minh bạch sử dụng
                </div>
                <h2 className="section-heading" style={{ fontSize: 23 }}>
                  Mỗi ly cà phê của bạn giúp gì?
                </h2>
                <p style={{ margin: '0 0 20px', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  Toàn bộ sự ủng hộ từ khán giả được tái đầu tư trực tiếp để nâng tầm chất lượng
                  nội dung và mang đến trải nghiệm nghe — xem tốt hơn mỗi ngày.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {SUPPORT_IMPACTS.map((item) => (
                    <div key={item.title}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          marginBottom: 4,
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: 14.5 }}>{item.title}</span>
                        <span
                          className="mono-text"
                          style={{ fontWeight: 700, fontSize: 13.5, color: item.color }}
                        >
                          {item.percent}%
                        </span>
                      </div>
                      <Progress
                        percent={item.percent}
                        showInfo={false}
                        strokeColor={item.color}
                        railColor="var(--bg-surface-soft)"
                        size={['100%', 8]}
                      />
                      <div
                        style={{
                          fontSize: 13,
                          color: 'var(--text-muted)',
                          marginTop: 4,
                          lineHeight: 1.55,
                        }}
                      >
                        {item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="surface-card-soft"
                style={{
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <HeartOutlined style={{ fontSize: 18 }} />
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  “Cảm ơn bạn rất nhiều vì đã ghé qua và luôn đồng hành. Dù là một nút đăng ký, một
                  lời bình luận hay một ly cà phê, mình đều trân trọng từ tận đáy lòng.”
                  <div style={{ marginTop: 6, fontWeight: 700, color: 'var(--text-primary)' }}>
                    — {BRAND_PROFILE.creatorName} ({BRAND_PROFILE.brandName})
                  </div>
                </div>
              </div>
            </div>
          </Col>

          {/* FAQ Accordion */}
          <Col xs={24} lg={13}>
            <div className="surface-card" style={{ padding: '26px 24px', height: '100%' }}>
              <div className="section-eyebrow">
                <QuestionCircleOutlined /> Giải đáp nhanh
              </div>
              <h2 className="section-heading" style={{ fontSize: 23, marginBottom: 18 }}>
                Câu hỏi thường gặp
              </h2>

              <Collapse
                accordion
                bordered={false}
                defaultActiveKey={['1']}
                style={{ background: 'transparent' }}
                items={FAQ_ITEMS.map((item) => ({
                  key: item.key,
                  label: (
                    <Space>
                      <span style={{ fontWeight: 700, fontSize: 14.5 }}>{item.question}</span>
                    </Space>
                  ),
                  children: (
                    <p
                      style={{
                        margin: 0,
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.answer}
                    </p>
                  ),
                  style: {
                    marginBottom: 12,
                    background: 'var(--bg-surface-soft)',
                    borderRadius: 16,
                    border: '1px solid var(--border-subtle)',
                    overflow: 'hidden',
                  },
                }))}
              />
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
