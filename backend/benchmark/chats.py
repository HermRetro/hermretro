"""Studio chat operations needed to resume a deletion before the benchmark page opens."""

from ..hermes import api as hermes_api
from ..hermes import host
from ..system import profiles


class GatewayError(Exception):
    """Hermes could not be reached, so the outcome of the call is unknown."""


class StudioChats:
    @staticmethod
    def _home():
        try:
            home = hermes_api.profile_dir(profiles.STUDIO_PROFILE)
            if not home.is_dir() or hermes_api.profile_is_deleted(home):
                raise GatewayError("The studio profile is unavailable.")
            return home
        except (ImportError, ValueError, OSError) as error:
            raise GatewayError("Hermes profile lookup is unavailable.") from error

    def footprints(self, sessions: list[str]) -> dict | None:
        try:
            return hermes_api.chat_footprints(self._home(), sessions)
        except GatewayError:
            return None

    def delete_chat(self, session: str) -> bool:
        try:
            hermes_api.delete_chat(self._home(), session)
        except (GatewayError, hermes_api.ChatDeleteError) as error:
            host.logger.warning("benchmark: Hermes did not delete a chat: %s", error)
            return False
        return True


def announce(payload: dict) -> None:
    hermes_api.broadcast("benchmark", payload)
