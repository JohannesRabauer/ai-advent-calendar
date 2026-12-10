package org.workshop.gifts;

import com.vaadin.flow.component.UI;
import com.vaadin.flow.component.grid.Grid;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.router.RouteParameters;

@Route("gifts")
@PageTitle("Gifts")
public class GiftListView extends VerticalLayout {

    public GiftListView(GiftService service) {
        Grid<Gift> grid = new Grid<>(Gift.class, false);
        grid.addColumn(Gift::name).setHeader("Gift");
        grid.addColumn(Gift::child).setHeader("Child");
        grid.addColumn(Gift::deadline).setHeader("Deadline");
        grid.setItems(service.findAll());
        grid.addItemClickListener(e -> UI.getCurrent().navigate(GiftDetailView.class,
                new RouteParameters("giftId", e.getItem().id())));
        add(grid);
    }
}
