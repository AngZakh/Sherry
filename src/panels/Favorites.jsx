import { Panel, PanelHeader, Group, Div, Text, Button } from '@vkontakte/vkui';
import { router } from '../routes';

export const Favorites = (props) => (
  <Panel {...props}>
    <PanelHeader left={<Button mode="tertiary" onClick={() => router.navigate(-1)}>← Назад</Button>}>
      Избранное
    </PanelHeader>
    <Group>
      <Div style={{ padding: 16 }}>
        <Text>❤️ Здесь будет список сохраненных вещей, которые вы добавили в избранное.</Text>
      </Div>
    </Group>
  </Panel>
);