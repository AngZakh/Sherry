import { Panel, PanelHeader, Group, Div, Text, Avatar, Title, SimpleCell, Button } from '@vkontakte/vkui';
import { router } from '../routes';

export const Profile = ({ fetchedUser, ...props }) => (
  <Panel {...props}>
    <PanelHeader left={<Button mode="tertiary" onClick={() => router.navigate(-1)}>← Назад</Button>}>
      Личный кабинет
    </PanelHeader>
    <Group>
      <Div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        {fetchedUser && <Avatar src={fetchedUser.photo_200} size={64} />}
        <Div>
          <Title level="2">
            {fetchedUser ? `${fetchedUser.first_name} ${fetchedUser.last_name}` : 'Гость'}
          </Title>
          <Text tone="secondary">Мой рейтинг: ⭐ 0.0</Text>
        </Div>
      </Div>
      <SimpleCell title="Мои вещи" description="Опубликованные и снятые" />
      <SimpleCell title="Мои бронирования" description="Активные и завершённые" />
      <SimpleCell title="Избранное" />
    </Group>
  </Panel>
);