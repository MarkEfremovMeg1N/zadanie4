import React from "react";
import {
  Card,
  List,
  Typography,
  Image,
  ConfigProvider,
  Space,
} from "antd";


const { Text, Title } = Typography;

const hyperlinkList = [
  { id: 1, description: "Абсолютная гиперссылка на главную страницу kubsu.ru", url: "http://kubsu.ru" },
  { id: 2, description: "Абсолютная гиперссылка на главную страницу kubsu.ru по https", url: "https://kubsu.ru" },
  { id: 3, description: "Ссылка-изображение", url: "https://kubsu.ru", image: "/images/example-image.jpg" },
  { id: 4, description: "Сокращённая ссылка на внутреннюю страницу", url: "/contacts" },
  { id: 5, description: "Сокращённая ссылка на главную страницу", url: "/" },
  { id: 6, description: "Ссылка на фрагмент текущей страницы", url: "#bottom" },
  { id: 7, description: "Ссылка с тремя параметрами в URL", url: "https://example.com/page?param1=one&param2=two&param3=three" },
  { id: 8, description: "Ссылка с параметром id в URL", url: "https://example.com/user?id=15" },
  { id: 9, description: "Относительная ссылка на страницу в текущем каталоге", url: "localpage.html" },
  { id: 10, description: "Относительная ссылка на страницу в каталоге about", url: "about/info.html" },
  { id: 11, description: "Относительная ссылка уровнем выше", url: "../upperpage.html" },
  { id: 12, description: "Относительная ссылка двумя уровнями вышеf", url: "../../twolevelsup.html" },
  { id: 13, description: "Контекстная ссылка в тексте абзаца", url: "https://example.com/context" },
  { id: 14, description: "Ссылка на фрагмент стороннего сайта", url: "https://developer.mozilla.org/en-US/docs/Web/HTML#links" },
  { id: 15, description: "Ссылки в областях изображения (map)", url: "#imagemap" },
  { id: 16, description: "Ссылка с пустым href", url: "" },
  { id: 17, description: "Ссылка без href", url: null },
  { id: 18, description: "Ссылка с nofollow", url: "https://example.com/nofollow", rel: "nofollow" },
  { id: 19, description: "Noindex ссылка", url: "https://example.com/noindex", noindex: true },
  { id: 20, description: "Ссылка с title", url: "https://example.com/titled", title: "Пример ссылки с title" },
  { id: 21, description: "FTP ссылка с авторизацией", url: "ftp://user:password@ftp.example.com/file.txt" }
];

const containerStyle = css`
  max-width: 800px;
  margin: auto;
  padding: 15px;
  
  @media (max-width: 600px) {
    padding: 10px;
  }
`;

export default function App() {
  const renderLink = (item) => {
    if (item.image) {
      return <a href={item.url}><Image width={180} src={item.image} /></a>;
    }
    if (item.url === null) {
      return <Text type="secondary">Ссылка без href</Text>;
    }
    if (item.noindex) {
      return (
        <span dangerouslySetInnerHTML={{
          __html: <noindex><a href="${item.url}">${item.description}</a></noindex>
        }} />
      );
    }
    return (
      <a href={item.url} rel={item.rel} title={item.title}>
        {item.description}
      </a>
    );
  };

  return (
    <ConfigProvider>
      <div css={containerStyle}>
        <Space direction="vertical" size={20} style={{ width: "100%" }}>
          
          <Card>
            <Title level={2}>Типы HTML-ссылок</Title>
            <Image width={120} src="/logo.png" />
          </Card>

          <Card>
            <List
              itemLayout="vertical"
              dataSource={hyperlinkList}
              renderItem={(item) => (
                <List.Item>
                  <Text strong>{item.id}. </Text>
                  {renderLink(item)}
                </List.Item>
              )}
            />
          </Card>

          <Card>
            <Title level={3}>Пример карты изображения</Title>

            <Image width={350} src="/images/map-example.jpg" useMap="#examplemap" />

            <map name="examplemap">
              <area shape="rect" coords="0,0,200,200" href="https://kubsu.ru" />
              <area shape="circle" coords="300,100,80" href="https://example.com" />
            </map>
          </Card>

          <div id="bottom">
            <Card>
              <Title level={4}>Фрагмент страницы (#bottom)</Title>
            </Card>
          </div>

        </Space>
      </div>
    </ConfigProvider>
  );
}
