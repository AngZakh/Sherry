import { Panel, PanelHeader, Group, Div, Text, Button } from '@vkontakte/vkui';
import { router } from '../routes';

export const NewItem = (props) => (
  <Panel {...props}>
    <PanelHeader left={<Button mode="tertiary" onClick={() => router.navigate(-1)}>← Назад</Button>}>
      Разместить новую вещь
    </PanelHeader>
    <Group>
      <Div style={{ padding: 16 }}>
        <Text>📸 Здесь будет загрузка фото, выбор категории, описание, район и тип вознаграждения.</Text>
      </Div>
    </Group>
  </Panel>
);