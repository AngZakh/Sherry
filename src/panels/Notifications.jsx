import { Panel, PanelHeader, Group, Div, Text, Button } from '@vkontakte/vkui';
import { router } from '../routes';

export const Notifications = (props) => (
  <Panel {...props}>
    <PanelHeader left={<Button mode="tertiary" onClick={() => router.navigate(-1)}>← Назад</Button>}>
      Уведомления
    </PanelHeader>
    <Group>
      <Div style={{ padding: 16 }}>
        <Text>Здесь будут уведомления о новых сообщениях, статусах бронирования и системные оповещения.</Text>
      </Div>
    </Group>
  </Panel>
);
