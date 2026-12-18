require 'sketchup.rb'

module IdeaEstudio
  def self.mostrar_version
    UI.messagebox("IdeaEstudio #{VERSION}")
  end

  # El menú se crea una sola vez aunque el archivo se recargue.
  unless file_loaded?(__FILE__)
    menu = UI.menu('Extensions').add_submenu('IdeaEstudio')
    menu.add_item('Versión') { mostrar_version }
    file_loaded(__FILE__)
  end
end
